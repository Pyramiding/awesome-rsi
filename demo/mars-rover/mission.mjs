import { budget, maxBudget, runExperiment } from "./experiment.mjs?v=2";
import { renderRouteMap } from "./route-map.mjs?v=1";

const byId = id => document.getElementById(id);
const controls = {
  budget: byId("candidate-budget"),
  next: byId("next-round"),
  end: byId("run-to-end"),
  reset: byId("reset-experiment"),
};
const viewport = {
  progress: byId("round-progress"),
  budget: byId("budget-progress"),
  scoreContext: byId("score-context"),
  fixedScore: byId("fixed-score"),
  adaptiveScore: byId("adaptive-score"),
  history: byId("step-history"),
  title: byId("step-title"),
  note: byId("step-note"),
  status: byId("lab-status"),
  baseline: byId("baseline"),
  arms: byId("arms"),
  fixed: byId("fixed-arm"),
  adaptive: byId("adaptive-arm"),
  holdout: byId("heldout"),
  scores: byId("holdout-scores"),
  scenario: byId("scenario"),
  energy: byId("scenario-energy"),
  routes: byId("routes"),
  sweepRows: byId("budget-sweep-rows"),
  takeaway: byId("budget-takeaway"),
};
const strategies = [
  ["baseline", "初始基线"],
  ["fixed", "固定搜索"],
  ["adaptive", "自适应搜索"],
];
const numbers = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1 });

let iterator;
let steps;
let history;
let rounds;
let scenarioIndex;
let finished;
let selectedBudget;
let budgetResults;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function fraction(value, total) {
  return numbers.format(value) + " / " + numbers.format(total);
}

function titleFor(step) {
  if (step.kind === "round") return "第 " + step.round + " 轮";
  return step.kind === "final" ? "最终验收" : "初始基线";
}

function verdict(arm) {
  return arm.accepted ? "采纳" : "回退";
}

function recordNext() {
  const next = iterator.next();
  if (next.done) {
    finished = true;
    return;
  }
  const step = next.value;
  const index = steps.length;
  steps.push(step);
  if (step.kind === "round") rounds += 1;
  if (step.kind === "final") finished = true;

  const item = element("li");
  const button = element("button", titleFor(step));
  button.type = "button";
  button.addEventListener("click", () => {
    render(index);
    viewport.title.focus();
  });
  item.append(button);
  viewport.history.append(item);
  history.push(button);
}

function renderArm(panel, arm) {
  const field = name => panel.querySelector('[data-arm-field="' + name + '"]');
  field("verdict").textContent = verdict(arm);
  panel.dataset.result = arm.accepted ? "accepted" : "rejected";
  field("name").textContent = arm.name;
  const showMetric = (name, stat) => {
    const detail = element("span", fraction(stat.passed, stat.total) + " 个场景达标", "metric-detail");
    field(name).replaceChildren(fraction(stat.score, stat.max), detail);
  };
  showMetric("candidate", arm.candidate);
  showMetric("active", arm.active);
  for (const name of ["search", "trigger", "reason", "safety"]) {
    field(name).textContent = arm[name] ?? "";
  }
}

function renderCase(holdout) {
  const scenario = holdout.cases[scenarioIndex];
  const target = Number.isFinite(scenario.target) ? " · 取样目标 " + numbers.format(scenario.target) + " 分" : "";
  viewport.energy.textContent = "电量上限 " + numbers.format(scenario.energy) + target;
  viewport.routes.replaceChildren(...strategies.map(([key, name]) => {
    const plan = scenario[key];
    const card = element("article", undefined, "route");
    card.dataset.passed = String(plan.passed);
    const readings = element("dl");
    for (const [label, value] of [
      ["采样得分", numbers.format(plan.score)],
      ["已用电量", fraction(plan.used, scenario.energy)],
    ]) {
      const pair = element("div");
      pair.append(element("dt", label), element("dd", value));
      readings.append(pair);
    }
    const meter = element("meter");
    meter.max = scenario.energy;
    meter.value = plan.used;
    meter.setAttribute("aria-label", name + "的电量消耗");

    const path = element("ol", undefined, "route-path");
    path.setAttribute("aria-label", name + "的行驶路线");
    plan.path.forEach((stop, index) => {
      const point = element("li");
      point.append(element("span", stop));
      if (index < plan.path.length - 1) {
        const arrow = element("span", "→");
        arrow.setAttribute("aria-hidden", "true");
        point.append(arrow);
      }
      path.append(point);
    });
    const result = element("p", plan.passed ? "场景达标" : "场景未达标", "route-verdict");
    card.append(element("h5", name), readings, meter, path, result, renderRouteMap(scenario, plan, name));
    return card;
  }));
}

function renderHoldout(holdout) {
  viewport.scores.replaceChildren(...strategies.map(([key, name]) => {
    const stat = holdout[key];
    const row = element("tr");
    const label = element("th", name);
    label.scope = "row";
    row.append(label, element("td", fraction(stat.score, stat.max)), element("td", fraction(stat.passed, stat.total)));
    return row;
  }));
  viewport.scenario.replaceChildren(...holdout.cases.map((scenario, index) => {
    const option = element("option", scenario.name);
    option.value = String(index);
    return option;
  }));
  viewport.scenario.selectedIndex = scenarioIndex;
  renderCase(holdout);
}

function evaluateBudgets() {
  return Array.from({ length: maxBudget }, (_, index) => {
    const limit = index + 1;
    const { holdout } = [...runExperiment(limit)].at(-1);
    return { limit, fixed: holdout.fixed, adaptive: holdout.adaptive };
  });
}

function renderBudgetSweep() {
  budgetResults ??= evaluateBudgets();
  const describeBest = key => {
    const best = Math.max(...budgetResults.map(result => result[key].score));
    const first = budgetResults.find(result => result[key].score === best);
    return first.limit + " 次首次达到 " + fraction(best, first[key].max);
  };
  viewport.takeaway.textContent = "固定搜索 " + describeBest("fixed") +
    "，自适应搜索 " + describeBest("adaptive") + "。";
  viewport.sweepRows.replaceChildren(...budgetResults.map(({ limit, fixed, adaptive }) => {
    const row = element("tr");
    const label = element("th", String(limit));
    label.scope = "row";
    if (limit === selectedBudget) {
      row.dataset.selected = "";
      label.append(element("span", "本次", "budget-current"));
    }
    row.append(label, element("td", fraction(fixed.score, fixed.max)), element("td", fraction(adaptive.score, adaptive.max)));
    return row;
  }));
}

function render(index) {
  const step = steps[index];
  const title = titleFor(step);
  history.forEach((button, position) => {
    if (position === index) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  viewport.title.textContent = title;
  viewport.scoreContext.textContent = title + " · 训练分";
  viewport.progress.textContent = fraction(rounds, selectedBudget);
  viewport.budget.value = rounds;
  const fixed = step.kind === "round" ? step.fixed.active : step.train.fixed;
  const adaptive = step.kind === "round" ? step.adaptive.active : step.train.adaptive;
  viewport.fixedScore.textContent = fraction(fixed.score, fixed.max);
  viewport.adaptiveScore.textContent = fraction(adaptive.score, adaptive.max);

  if (step.kind !== "final") {
    viewport.scores.replaceChildren();
    viewport.scenario.replaceChildren();
    viewport.routes.replaceChildren();
    viewport.energy.textContent = "";
    viewport.sweepRows.replaceChildren();
    viewport.takeaway.textContent = "";
  }
  viewport.baseline.hidden = step.kind !== "baseline";
  viewport.arms.hidden = step.kind !== "round";
  viewport.holdout.hidden = step.kind !== "final";
  let status = title;
  if (step.kind === "round") {
    renderArm(viewport.fixed, step.fixed);
    renderArm(viewport.adaptive, step.adaptive);
    viewport.note.textContent = "候选训练分提高，且原有场景继续达标，才会进入下一轮。";
    status += " · 固定搜索" + verdict(step.fixed) + "，自适应搜索" + verdict(step.adaptive) + "。";
    if (!step.fixed.accepted) status += "固定搜索：" + step.fixed.reason + step.fixed.safety;
    if (!step.adaptive.accepted) status += "自适应搜索：" + step.adaptive.reason + step.adaptive.safety;
  } else if (step.kind === "final") {
    renderHoldout(step.holdout);
    renderBudgetSweep();
    const { fixed, adaptive } = step.holdout;
    viewport.note.textContent = "每组评估 " + selectedBudget + " 个候选后，固定搜索在 " +
      fraction(fixed.passed, fixed.total) + " 个留出场景达标，自适应搜索在 " +
      fraction(adaptive.passed, adaptive.total) + " 个场景达标。";
  } else {
    viewport.note.textContent = "两组都从「优先去最近的样点」出发。运行第一轮，看看训练分提高的候选为什么会被回退。";
  }
  viewport.status.textContent = (index < steps.length - 1 ? "回看 · " : "") + status;

  controls.next.disabled = finished;
  controls.end.disabled = finished;
  controls.reset.disabled = false;
}

function advance(toEnd) {
  if (finished) return;
  do {
    recordNext();
  } while (toEnd && !finished);
  render(steps.length - 1);
  if (finished) viewport.title.focus();
}

function reset() {
  selectedBudget = Number(controls.budget.value);
  viewport.budget.max = selectedBudget;
  iterator = runExperiment(selectedBudget);
  steps = [];
  history = [];
  rounds = 0;
  scenarioIndex = 0;
  finished = false;
  budgetResults = undefined;
  viewport.history.replaceChildren();
  recordNext();
  render(0);
}

controls.budget.replaceChildren(...Array.from({ length: maxBudget }, (_, index) => {
  const value = index + 1;
  return new Option(value + " 次", String(value), value === budget, value === budget);
}));
controls.budget.disabled = false;
controls.budget.addEventListener("change", () => {
  reset();
  viewport.status.textContent = "每组预算已设为 " + selectedBudget + " 次，实验回到初始基线。";
});
controls.next.addEventListener("click", () => advance(false));
controls.end.addEventListener("click", () => advance(true));
controls.reset.addEventListener("click", reset);
viewport.scenario.addEventListener("change", () => {
  scenarioIndex = viewport.scenario.selectedIndex;
  renderCase(steps.at(-1).holdout);
});
reset();
