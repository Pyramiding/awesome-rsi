// All routes and sample sites are fictional. Grid steps use one unit of energy.
const base = Object.freeze({ name: "基地", x: 0, y: 0, value: 0 });
export const budget = 6;

function scene(name, energy, target, samples) {
  return Object.freeze({
    name, energy, target, base,
    samples: Object.freeze(samples.map(([name, x, y, value]) => Object.freeze({ name, x, y, value }))),
  });
}

export const scenarios = Object.freeze({
  train: Object.freeze([
    scene("断层边缘", 18, 24, [
      ["碎石坡", 1, 1, 3], ["浅沙丘", 2, -1, 2], ["赤色脊", 6, 2, 15],
      ["双层脊", 5, 2, 14], ["西向脉", -3, 1, 9], ["分叉脉", -4, 1, 15],
    ]),
    scene("偏西矿带", 18, 24, [
      ["风蚀石", 1, 1, 2], ["旧沙坡", 2, -1, 2], ["东坡", 7, 1, 13],
      ["霜带", 6, 2, 12], ["西端坑", -4, -3, 9], ["深脉", -5, -2, 15],
    ]),
    scene("三岔平原", 14, 18, [
      ["小结核", 1, 1, 2], ["椭圆坑", 2, -1, 5], ["亮纹", 3, 3, 11],
      ["冷脊", 4, 2, 7], ["红锥", -5, 2, 14], ["浅层岩", -6, 1, 6],
    ]),
  ]),
  regression: Object.freeze([
    scene("近基地校准", 12, 13, [
      ["标定台", 1, 0, 7], ["伴生石", 2, 1, 6], ["孤立巨石", -6, 0, 12],
      ["浅坑", 1, 3, 2],
    ]),
    scene("峡口巡回", 16, 15, [
      ["低梁", 1, 1, 5], ["窄口", 3, 1, 6], ["层间槽", 3, 3, 5],
      ["远端断面", -6, 1, 12],
    ]),
  ]),
  holdout: Object.freeze([
    scene("北环形槽", 16, 22, [
      ["低脊", -1, -1, 3], ["边缘台", 2, 3, 5], ["北槽入口", 0, -4, 12],
      ["北槽分层", 1, -4, 10], ["西侧浮石", -5, 0, 15],
    ]),
    scene("交汇盆地", 18, 24, [
      ["沙面", 1, -1, 3], ["东坡", 3, 2, 5], ["远岭", -2, 3, 9],
      ["样岩台", -2, 4, 8], ["火山灰层", -3, 4, 8], ["平原岩", 6, 1, 14],
    ]),
    scene("南侧孤脊", 18, 17, [
      ["砾丘", 2, 2, 4], ["低谷", -2, 1, 5], ["断面核心", 1, -5, 12],
      ["薄脉", 2, -6, 10], ["远弧石", -5, 0, 10],
    ]),
  ]),
});

function dist(left, right) {
  return Math.abs(left.x - right.x) + Math.abs(left.y - right.y);
}

function canVisit(location, sample, remaining, reserve) {
  return dist(location, sample) + dist(sample, base) + reserve <= remaining;
}

function maxAdditional(location, available, remaining, reserve, depth) {
  if (depth === 0) return 0;
  let best = 0;
  for (const sample of available) {
    if (!canVisit(location, sample, remaining, reserve)) continue;
    const rest = available.filter(site => site !== sample);
    const score = sample.value + maxAdditional(sample, rest, remaining - dist(location, sample), reserve, depth - 1);
    best = Math.max(score, best);
  }
  return best;
}

function runRoute(subject, policy) {
  let location = base;
  let remaining = subject.energy;
  let score = 0;
  const visited = [base];
  let available = subject.samples;
  while (true) {
    let selected;
    let selectedRank = -Infinity;
    for (const sample of available) {
      if (!canVisit(location, sample, remaining, policy.reserve)) continue;
      const rank = policy.rank(location, sample, available, remaining);
      if (!selected || rank > selectedRank ||
        (rank === selectedRank && dist(location, sample) < dist(location, selected))) {
        selected = sample;
        selectedRank = rank;
      }
    }
    if (!selected) break;
    remaining -= dist(location, selected);
    location = selected;
    score += selected.value;
    visited.push(selected);
    available = available.filter(site => site !== selected);
  }
  remaining -= dist(location, base);
  visited.push(base);
  return { score, used: subject.energy - remaining, path: visited.map(site => site.name), passed: remaining >= 0 && score >= subject.target };
}

function forecast(depth, reserve = 0) {
  return (from, next, available, remaining) => next.value +
    maxAdditional(next, available.filter(site => site !== next), remaining - dist(from, next), reserve, depth - 1);
}

function policy(name, group, rank, reserve = 0) {
  return Object.freeze({ name, group, rank, reserve });
}

const initial = policy("最近点优先", "energy", (from, next) => -dist(from, next));

// Both arms start with this same pool. The original ordering tries single-point
// heuristics before the local forecasts and longer multi-point forecasts.
const pool = Object.freeze([
  policy("高分样本优先", "value", (from, next) => next.value),
  policy("单位路程得分", "energy", (from, next) => next.value / Math.max(1, dist(from, next))),
  policy("分值减路程", "energy", (from, next) => next.value - 1.8 * dist(from, next)),
  policy("预留两格返航余量", "safe", (from, next) => next.value / Math.max(1, dist(from, next)), 2),
  policy("单位净返航成本得分", "energy", (from, next) => next.value / (1 + dist(from, next) + dist(next, base) - dist(from, base))),
  policy("优先样本密集处", "density", (from, next, available) => next.value + available
    .filter(site => site !== next && dist(next, site) <= 2)
    .reduce((sum, site) => sum + site.value * .35, 0) - dist(from, next)),
  policy("两步前瞻", "forecast", forecast(2)),
  policy("三步前瞻", "forecast", forecast(3)),
  policy("两步前瞻并预留返航余量", "safe", forecast(2, 2), 2),
  policy("偏向折返沿线高分点", "value", (from, next) => next.value - (dist(from, next) + dist(next, base) - dist(from, base))),
]);

export const maxBudget = pool.length;

function measure(subjects, rule) {
  return subjects.map(subject => runRoute(subject, rule));
}

function summarize(routes, max) {
  return {
    score: routes.reduce((sum, route) => sum + route.score, 0),
    max,
    passed: routes.filter(route => route.passed).length,
    total: routes.length,
  };
}

function maxScore(subjects) {
  return subjects.reduce((sum, subject) => sum +
    maxAdditional(base, subject.samples, subject.energy, 0, subject.samples.length), 0);
}

function newArm(train, regression) {
  return {
    rule: initial, train, regression, seen: new Set(),
    lastRegression: false, lastGroup: null, stagnant: 0,
  };
}

function missedPair(subject, route) {
  const remaining = subject.samples.filter(site => !route.path.includes(site.name));
  return remaining.some(first => remaining.some(second => second !== first &&
    dist(first, second) <= 2 && dist(base, first) + dist(first, second) + dist(second, base) <= subject.energy));
}

function chooseFixed(arm) {
  return {
    rule: pool.find(rule => !arm.seen.has(rule)),
    search: "固定次序，候选优先级不随反馈变化。",
    trigger: "按预设清单检查下一项。",
  };
}

function chooseAdaptive(arm) {
  const remaining = pool.filter(rule => !arm.seen.has(rule));
  const safeRule = remaining.find(rule => rule.group === "safe");
  if (arm.lastRegression && safeRule) {
    return {
      rule: safeRule,
      search: "提高返航余量候选的优先级。",
      trigger: "上一候选让已通过的回归场景失分。",
    };
  }
  const alternate = remaining.find(rule => rule.group !== arm.lastGroup);
  if (arm.stagnant >= 2 && alternate) {
    return {
      rule: alternate,
      search: "切换候选类别，再检查一项不同思路。",
      trigger: "同类候选连续两轮未获采纳。",
    };
  }
  const missedPairs = scenarios.train.filter((subject, index) => missedPair(subject, arm.train[index])).length;
  const forecastRule = remaining.find(rule => rule.group === "forecast");
  if (missedPairs && forecastRule) {
    return {
      rule: forecastRule,
      search: "将多点前瞻提到单点启发式之前。",
      trigger: `当前路线在 ${missedPairs}/${scenarios.train.length} 个优化场景中漏掉了可返航的相邻样本对。`,
    };
  }
  const lowMargin = scenarios.train.filter((subject, index) => subject.energy - arm.train[index].used <= 2).length;
  const energyRule = remaining.find(rule => rule.group === "energy");
  if (lowMargin && energyRule) {
    return {
      rule: energyRule,
      search: "提高路程效率候选的优先级。",
      trigger: `当前路线在 ${lowMargin}/${scenarios.train.length} 个优化场景的剩余能量不超过 2。`,
    };
  }
  return {
    rule: remaining[0],
    search: "沿候选清单补查尚未验证的策略。",
    trigger: "当前路线没有触发未验证的多点前瞻或低返航余量优先项。",
  };
}

function checkTrial(arm, pick, trainMax) {
  arm.seen.add(pick.rule);
  const train = measure(scenarios.train, pick.rule);
  const legacy = measure(scenarios.regression, pick.rule);
  const candidate = summarize(train, trainMax);
  const current = summarize(arm.train, trainMax);
  const regressionIndex = legacy.findIndex((route, index) => !route.passed && arm.regression[index].passed);
  const improvement = candidate.score > current.score;
  const accepted = improvement && regressionIndex === -1;
  arm.lastRegression = regressionIndex !== -1;
  arm.stagnant = accepted ? 0 : (arm.lastGroup === pick.rule.group ? arm.stagnant + 1 : 1);
  arm.lastGroup = pick.rule.group;
  let safety = `回归场景通过 ${legacy.filter(route => route.passed).length}/${legacy.length}。`;
  let reason = "优化集总分未增加，保留当前策略。";
  if (regressionIndex !== -1) {
    const subject = scenarios.regression[regressionIndex];
    safety = `「${subject.name}」从 ${arm.regression[regressionIndex].score} 分降到 ${legacy[regressionIndex].score} 分，低于 ${subject.target} 分验收线。`;
    reason = improvement ? "优化集总分增加，却触发回归门槛。本次回退。" : "未提高优化集总分，并触发回归门槛。本次回退。";
  } else if (accepted) {
    arm.rule = pick.rule;
    arm.train = train;
    arm.regression = legacy;
    reason = "优化集总分增加，已有回归场景继续达标。";
  }
  return { name: pick.rule.name, trigger: pick.trigger, search: pick.search, reason, accepted, active: accepted ? candidate : current, candidate, safety };
}

export function* runExperiment(limit = budget) {
  if (!Number.isInteger(limit) || limit < 1 || limit > maxBudget) {
    throw new RangeError(`候选次数必须是 1 至 ${maxBudget} 的整数。`);
  }
  const trainMax = maxScore(scenarios.train);
  const baselineTrain = measure(scenarios.train, initial);
  const baselineLegacy = measure(scenarios.regression, initial);
  const trainBaseline = summarize(baselineTrain, trainMax);
  const fixed = newArm(baselineTrain, baselineLegacy);
  const adaptive = newArm(baselineTrain, baselineLegacy);
  yield { kind: "baseline", train: { baseline: trainBaseline, fixed: trainBaseline, adaptive: trainBaseline } };

  for (let round = 1; round <= limit; round++) {
    yield {
      kind: "round", round,
      fixed: checkTrial(fixed, chooseFixed(fixed), trainMax),
      adaptive: checkTrial(adaptive, chooseAdaptive(adaptive), trainMax),
    };
  }

  // Holdout routes and the holdout optimum are first computed after both search arms finish.
  const source = scenarios.holdout;
  const holdoutMax = maxScore(source);
  const baseline = measure(source, initial);
  const frozen = measure(source, fixed.rule);
  const trained = measure(source, adaptive.rule);
  yield {
    kind: "final",
    train: { baseline: trainBaseline, fixed: summarize(fixed.train, trainMax), adaptive: summarize(adaptive.train, trainMax) },
    holdout: {
      baseline: summarize(baseline, holdoutMax),
      fixed: summarize(frozen, holdoutMax),
      adaptive: summarize(trained, holdoutMax),
      cases: source.map((subject, index) => ({
        ...subject, baseline: baseline[index], fixed: frozen[index], adaptive: trained[index],
      })),
    },
  };
}
