import { runExperiment, totals } from "./experiment.mjs";

const byId = id => document.getElementById(id);
const nextButton = byId("next-round");
const runToEndButton = byId("run-to-end");
const resetButton = byId("reset-experiment");
const history = byId("step-history");
const report = document.querySelector(".report");
const title = byId("step-title");
const outcome = byId("step-outcome");
const notice = byId("step-notice");
const status = byId("lab-status");
const trialDetails = byId("trial-details");
const regressionEvidence = byId("regression-evidence");
const holdoutResults = byId("holdout-results");
const holdoutCase = byId("holdout-case");
const counts = (amount, total) => amount + " / " + total;

let iterator;
let steps;
let historyButtons;
let finished;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function verdict(step) {
  if (step.kind === "baseline") return "基线";
  if (step.kind === "final") return "验收";
  return step.accepted ? "采纳" : "回退";
}

function stepTitle(step) {
  if (step.kind === "baseline") return "初始规则";
  if (step.kind === "final") return "最终验收";
  return step.title;
}

function addHistory(step, index) {
  const item = element("li");
  const button = element("button");
  button.type = "button";
  const marker = step.kind === "final" ? "终" : String(index).padStart(2, "0");
  const symbol = element("span", marker, "marker");
  symbol.setAttribute("aria-hidden", "true");
  const label = element("span", undefined, "history-label");
  label.append(element("strong", stepTitle(step)), element("small", verdict(step)));
  button.append(symbol, label);
  button.addEventListener("click", () => render(index));
  item.append(button);
  history.append(item);
  historyButtons.push(button);
}

function evidence(comparison, beforeLabel, afterLabel) {
  const result = document.createDocumentFragment();
  const values = element("dl", undefined, "numbers");
  const entries = [
    [beforeLabel, comparison.before, ""],
    [afterLabel, comparison.after, comparison.after === comparison.expected ? "candidate" : "candidate is-wrong"],
    ["标准值", comparison.expected, "expected"],
  ];
  for (const [label, value, className] of entries) {
    const row = element("div", undefined, className);
    const number = element("dd", String(value));
    if (label === afterLabel) {
      number.append(element("span", comparison.after === comparison.expected ? "，符合标准值" : "，与标准值不符", "sr-only"));
    }
    row.append(element("dt", label), number);
    values.append(row);
  }
  result.append(
    element("p", comparison.question, "case-question"),
    element("p", comparison.window, "case-window"),
    values,
  );
  return result;
}

function eventTable(events, id, description) {
  const wrapper = element("div", undefined, "event-wrap");
  wrapper.tabIndex = 0;
  wrapper.setAttribute("role", "region");
  wrapper.setAttribute("aria-labelledby", id);
  const table = element("table");
  const caption = element("caption", description);
  caption.id = id;
  table.append(caption);
  const head = table.createTHead().insertRow();
  for (const heading of ["日期", "借阅单", "读者", "事件"]) {
    const cell = element("th", heading);
    cell.scope = "col";
    head.append(cell);
  }
  const body = table.createTBody();
  for (const event of events) {
    const row = body.insertRow();
    row.append(
      element("td", "4 月 " + event.day + " 日"),
      element("td", event.loan),
      element("td", event.reader),
      element("td", event.action),
    );
  }
  wrapper.append(table);
  return wrapper;
}

function renderTrial(step) {
  byId("trigger").textContent = step.trigger;
  byId("reason").textContent = step.reason;
  byId("proposed-optimize").textContent = counts(step.proposed.optimize, totals.optimize);
  byId("proposed-regression").textContent = counts(step.proposed.regression, totals.regression);
  byId("focus-comparison").replaceChildren(evidence(step.focus, "改动前", "候选规则"));

  const counterexample = step.counterexample;
  regressionEvidence.hidden = !counterexample;
  if (counterexample) {
    byId("guard-comparison").replaceChildren(evidence(counterexample, "改动前", "候选规则"));
    byId("step-events").replaceChildren(
      eventTable(counterexample.events, "round-events-caption", "回归题借阅事件"),
    );
  } else {
    byId("guard-comparison").replaceChildren();
    byId("step-events").replaceChildren(eventTable(step.focus.events, "round-events-caption", "错题借阅事件"));
  }
}

function renderHoldoutCase(holdout) {
  const sample = holdout.cases[holdoutCase.selectedIndex];
  if (!sample) return;
  byId("holdout-case-detail").replaceChildren(evidence(sample, "初始规则", "最终规则"));
  byId("holdout-events").replaceChildren(eventTable(sample.events, "holdout-events-caption", "留出题借阅事件"));
}

function renderHoldout(holdout) {
  byId("holdout-score").textContent = counts(holdout.baseline, totals.holdout) + " → " + counts(holdout.final, totals.holdout);
  const options = holdout.cases.map((sample, index) => new Option(sample.question, String(index)));
  holdoutCase.replaceChildren(...options);
  renderHoldoutCase(holdout);
}

function render(index) {
  const step = steps[index];
  const isTrial = step.kind === "trial";
  const isFinal = step.kind === "final";
  historyButtons.forEach((button, position) => {
    if (position === index) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  byId("active-rule").textContent = step.active.rule;
  byId("active-optimize").textContent = counts(step.active.optimize, totals.optimize);
  byId("active-regression").textContent = counts(step.active.regression, totals.regression);
  byId("step-kicker").textContent = isTrial ? "第 " + index + " 轮" : verdict(step);
  title.textContent = stepTitle(step);
  outcome.textContent = verdict(step);
  outcome.hidden = !isTrial;
  report.dataset.status = isTrial && !step.accepted ? "rejected" : step.kind;
  trialDetails.hidden = !isTrial;
  holdoutResults.hidden = !isFinal;
  if (!isFinal) {
    byId("holdout-score").textContent = "";
    holdoutCase.replaceChildren();
    byId("holdout-case-detail").replaceChildren();
    byId("holdout-events").replaceChildren();
  }
  notice.hidden = isTrial;
  if (isTrial) {
    renderTrial(step);
  } else if (isFinal) {
    notice.textContent = "实验结束。下面可以逐题核对基线、最终规则和标准答案。";
    renderHoldout(step.holdout);
  } else {
    notice.textContent = "初始规则已在优化题和回归题上运行。选择「运行下一轮」检查第一个候选，或运行到最终验收。";
  }

  nextButton.disabled = finished;
  runToEndButton.disabled = finished;
  resetButton.disabled = false;
  status.textContent = (index < steps.length - 1 ? "查看记录 · " : "") + stepTitle(step) + " · " + verdict(step);
}

function recordNextStep() {
  const next = iterator.next();
  if (next.done) {
    finished = true;
    return;
  }
  const index = steps.length;
  steps.push(next.value);
  addHistory(next.value, index);
  finished = next.value.kind === "final";
}

function advance(toEnd) {
  if (finished) return;
  do {
    recordNextStep();
  } while (toEnd && !finished);
  render(steps.length - 1);
  if (finished) title.focus();
}

function reset() {
  iterator = runExperiment();
  steps = [];
  historyButtons = [];
  finished = false;
  history.replaceChildren();
  recordNextStep();
  render(0);
}

nextButton.addEventListener("click", () => advance(false));
runToEndButton.addEventListener("click", () => advance(true));
resetButton.addEventListener("click", reset);
holdoutCase.addEventListener("change", () => renderHoldoutCase(steps.at(-1).holdout));
reset();
