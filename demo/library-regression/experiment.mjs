// All events, reader aliases, and expected counts were made for this public example.
const checkout = "借出";
const renewal = "续借";
const returned = "归还";

function entry(loan, reader, day, action) {
  return Object.freeze({ loan, reader, day, action });
}

function fixture(question, start, end, expected, events) {
  return Object.freeze({
    question, start, end, expected,
    window: `4 月 ${start} 日至 ${end} 日`,
    events: Object.freeze(events),
  });
}

const optimize = [
  fixture("借出后续借了一次，这几天新增了几笔借阅？", 3, 6, 2, [
    entry("A01", "读者甲", 3, checkout),
    entry("A01", "读者甲", 4, renewal),
    entry("A02", "读者乙", 5, checkout),
  ]),
  fixture("上期借出的书这期续借，和这期新借出的书一起算几笔？", 7, 12, 1, [
    entry("B01", "读者甲", 5, checkout),
    entry("B01", "读者甲", 8, renewal),
    entry("B02", "读者丙", 10, checkout),
  ]),
];

const regression = [
  fixture("同一位读者在不同日期开了两张借阅单，应当算几笔？", 3, 6, 2, [
    entry("C01", "读者乙", 3, checkout),
    entry("C02", "读者乙", 5, checkout),
  ]),
  fixture("新借出一本书，随后归还，期间新增了几笔借阅？", 3, 6, 1, [
    entry("D01", "读者丁", 3, checkout),
    entry("D01", "读者丁", 6, returned),
  ]),
];

const holdout = [
  fixture("同一读者借了两次，又有本期续借和跨期续借，共新增几笔？", 13, 18, 2, [
    entry("E01", "读者丁", 12, checkout),
    entry("E02", "读者甲", 13, checkout),
    entry("E02", "读者甲", 14, renewal),
    entry("E01", "读者丁", 15, renewal),
    entry("E03", "读者甲", 18, checkout),
    entry("E02", "读者甲", 19, returned),
  ]),
  fixture("本期只有续借和归还，新增借阅是多少？", 19, 24, 0, [
    entry("F01", "读者丙", 18, checkout),
    entry("F01", "读者丙", 20, renewal),
    entry("F01", "读者丙", 23, returned),
  ]),
  fixture("两位读者各新借一本书，期间新增了几笔？", 21, 26, 2, [
    entry("G01", "读者甲", 22, checkout),
    entry("G02", "读者乙", 26, checkout),
  ]),
];

export const totals = Object.freeze({
  optimize: optimize.length,
  regression: regression.length,
  holdout: holdout.length,
});

const cases = [...optimize, ...regression];
const baseline = Object.freeze({ key: "event", checkoutOnly: false });
const keyLabels = { event: "每条记录计一次", reader: "按读者去重", loan: "按借阅单去重" };

function inWindow(day, item) {
  return day >= item.start && day <= item.end;
}

function countLoans(item, rule) {
  const relevant = item.events.filter(row => inWindow(row.day, item) &&
    (row.action === checkout || (!rule.checkoutOnly && row.action === renewal)));
  if (rule.key === "event") return relevant.length;
  return new Set(relevant.map(row => row[rule.key])).size;
}

function measure(rule, fixtures = cases) {
  return new Map(fixtures.map(item => [item, countLoans(item, rule)]));
}

function passing(fixtures, results) {
  return fixtures.filter(item => results.get(item) === item.expected).length;
}

function summarize(rule, results) {
  const actions = rule.checkoutOnly ? "只计区间内的借出" : "计入区间内的借出和续借";
  return {
    rule: `${keyLabels[rule.key]} · ${actions}`,
    optimize: passing(optimize, results),
    regression: passing(regression, results),
  };
}

function compare(item, before, after) {
  const { question, window, expected, events } = item;
  return { question, window, expected, events, before: before.get(item), after: after.get(item) };
}

function propose(item, rule) {
  const renewals = item.events.filter(row => row.action === renewal && inWindow(row.day, item));
  const checkouts = new Map(item.events.filter(row => row.action === checkout).map(row => [row.loan, row.day]));
  if (rule.key === "event" && renewals.some(row => inWindow(checkouts.get(row.loan), item))) {
    const trigger = "同一张借阅单的借出和续借都落在查询区间，两条记录被计成了两笔。";
    return ["reader", "loan"].map(key => ({
      title: keyLabels[key], trigger, rule: { ...rule, key },
    }));
  }
  if (!rule.checkoutOnly && renewals.some(row => checkouts.get(row.loan) < item.start)) {
    return [{
      title: "以借出日计入新借阅",
      trigger: "有一张借阅单在区间开始前已借出，本期只有续借记录。",
      rule: { ...rule, checkoutOnly: true },
    }];
  }
  return [];
}

export function* runExperiment({ regressionGate = true } = {}) {
  let rule = baseline;
  const initial = measure(rule);
  let current = initial;
  yield { kind: "baseline", active: summarize(rule, current) };

  for (;;) {
    const failed = optimize.find(item => current.get(item) !== item.expected);
    if (!failed) break;
    let advanced = false;
    for (const candidate of propose(failed, rule)) {
      const previous = current;
      const measured = measure(candidate.rule);
      const proposed = summarize(candidate.rule, measured);
      const lost = cases.find(item => previous.get(item) === item.expected && measured.get(item) !== item.expected);
      const accepted = (!regressionGate || !lost) && proposed.optimize > passing(optimize, previous);
      let reason = "候选的优化题通过数没有增加，保留当前版本。";
      if (lost && regressionGate) reason = "原本通过的题出现退化，这次改动回退。";
      if (accepted) {
        reason = lost
          ? "优化题通过数增加。这一组只看优化分，尽管有原本通过的题退化，仍采纳候选。"
          : "优化题通过数增加，原来通过的题也全部通过。候选成为下一轮基线。";
        rule = candidate.rule;
        current = measured;
        advanced = true;
      }
      yield {
        kind: "trial", title: candidate.title, trigger: candidate.trigger,
        reason, accepted, active: summarize(rule, current), proposed,
        focus: compare(failed, previous, measured),
        counterexample: lost ? compare(lost, previous, measured) : null,
      };
      if (accepted) break;
    }
    if (!advanced) break;
  }

  // Holdout examples are first evaluated after the last selection decision.
  const initialHoldout = measure(baseline, holdout);
  const finalHoldout = measure(rule, holdout);
  yield {
    kind: "final", active: summarize(rule, current),
    regressionCases: regression.map(item => compare(item, initial, current)),
    holdout: {
      baseline: passing(holdout, initialHoldout),
      final: passing(holdout, finalHoldout),
      cases: holdout.map(item => compare(item, initialHoldout, finalHoldout)),
    },
  };
}
