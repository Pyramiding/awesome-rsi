const categories = {
  all: "全部",
  implementation: "落地项目",
  "agent-rsi": "Agent 自改写",
  "model-harness": "模型与 harness",
  engineering: "工具与实验",
  evaluation: "评测与环境",
  sharing: "公开分享",
  "technical-guide": "技术方案",
  research: "研究论文",
};
const dateLabels = {
  paper_v1: "预印本",
  released: "版本",
  repo_created: "建库",
  published: "发布",
  event: "活动",
};
const sourceLabels = {
  paper: "论文",
  project: "项目页",
  docs: "使用文档",
  example: "示例",
  recording: "实录",
  transcript: "逐字稿",
  companion: "配套材料",
};

const form = document.querySelector("#filters");
const libraryHeading = document.querySelector("#library");
const query = document.querySelector("#query");
const categoryContainer = document.querySelector("#categories");
const results = document.querySelector("#results");
const rowTemplate = document.querySelector("#result-template");
const detailTemplate = document.querySelector("#detail-template");
const desktopDetail = document.querySelector("#desktop-detail");
const mobileDetail = document.querySelector("#mobile-detail");
const readerDialog = document.querySelector("#reader-dialog");
const readerEmpty = document.querySelector("#reader-empty");
const backToResult = document.querySelector("#back-to-result");
const wideLayout = matchMedia("(min-width: 55rem)");
const status = document.querySelector("#result-status");
const loading = document.querySelector("#loading");
const empty = document.querySelector("#empty");
const loadError = document.querySelector("#load-error");
const retry = document.querySelector("#retry");
let prepared = [];
let selectedEntry = null;
let inputTimer;

function normalize(value) {
  return value.normalize("NFKC").toLowerCase().trim().replace(/[\s\p{Pd}_]+/gu, " ");
}

function prepare(entry) {
  const title = normalize(entry.title);
  const searchText = normalize([
    entry.title, entry.id, categories[entry.category], entry.summary,
    entry.what_changes, entry.evidence_scope, entry.publisher,
    entry.github?.full_name, ...(entry.tags ?? []),
  ].filter(Boolean).join(" "));
  return { entry, title, searchText };
}

function sourceUrl(value) {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password) {
    throw new Error("Invalid catalog link");
  }
  return url.href;
}

function addLink(container, label, url, title) {
  const link = document.createElement("a");
  link.href = sourceUrl(url);
  link.textContent = label;
  link.setAttribute("aria-label", label + "：" + title);
  container.append(link);
}

function detail(entry, inDialog = false) {
  const node = detailTemplate.content.firstElementChild.cloneNode(true);
  const mainUrl = sourceUrl(entry.url);
  node.querySelector(".reader-category").textContent = categories[entry.category];
  const date = node.querySelector(".reader-date");
  date.dateTime = entry.date;
  date.textContent = entry.date + " · " + dateLabels[entry.date_basis];

  const heading = document.createElement(inDialog ? "h1" : "h4");
  heading.className = "reader-title";
  heading.textContent = entry.title;
  if (entry.language) heading.lang = entry.language;
  if (inDialog) heading.id = "mobile-reader-title";
  else heading.tabIndex = -1;
  node.querySelector(".reader-heading").append(heading);

  const publisher = node.querySelector(".reader-publisher");
  if (entry.publisher) {
    publisher.textContent = entry.publisher;
    publisher.hidden = false;
  }
  node.querySelector(".reader-summary").textContent = entry.summary;
  node.querySelector(".reader-focus").textContent = entry.what_changes;
  node.querySelector(".reader-evidence").textContent = entry.evidence_scope;
  const primary = node.querySelector(".reader-primary");
  primary.href = mainUrl;
  primary.querySelector(".reader-primary-label").textContent = entry.github ? "打开代码仓库" : "打开原始资料";

  const sourceList = node.querySelector(".reader-links");
  const urls = new Set([mainUrl]);
  for (const [kind, url] of Object.entries(entry.sources ?? {})) {
    const href = sourceUrl(url);
    if (!sourceLabels[kind] || urls.has(href)) continue;
    addLink(sourceList, sourceLabels[kind], href, entry.title);
    urls.add(href);
  }
  sourceList.hidden = !sourceList.childElementCount;

  const evidenceLinks = node.querySelector(".reader-provenance");
  const release = entry.github?.latest_release;
  if (entry.date_evidence !== release?.url) {
    addLink(evidenceLinks, "日期来源", entry.date_evidence, entry.title);
  }
  if (release) addLink(evidenceLinks, "版本 " + release.tag, release.url, entry.title);
  if (entry.github) {
    const repo = entry.github;
    const license = repo.license === "pending" ? "许可待补充" : repo.license;
    addLink(evidenceLinks, license, repo.license_evidence, entry.title);
  }
  return node;
}

function updateRowControls() {
  for (const button of results.querySelectorAll(".result-row")) {
    if (wideLayout.matches) {
      button.setAttribute("aria-pressed", String(button.dataset.entry === selectedEntry?.id));
      button.setAttribute("aria-controls", "desktop-detail");
      button.removeAttribute("aria-haspopup");
    } else {
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-controls", "reader-dialog");
      button.removeAttribute("aria-pressed");
    }
  }
}

function showSelection(entry) {
  selectedEntry = entry;
  desktopDetail.replaceChildren(...(entry ? [detail(entry)] : []));
  desktopDetail.scrollTop = 0;
  readerEmpty.hidden = Boolean(entry);
  backToResult.hidden = !entry;
  updateRowControls();
}

function row(item) {
  const entry = item.entry;
  const node = rowTemplate.content.firstElementChild.cloneNode(true);
  const button = node.querySelector(".result-row");
  const title = node.querySelector(".row-title");
  title.textContent = entry.title;
  if (entry.language) title.lang = entry.language;
  const date = node.querySelector(".row-date");
  date.dateTime = entry.date;
  date.textContent = entry.date;
  node.querySelector(".row-category").textContent = categories[entry.category];
  button.dataset.entry = entry.id;
  button.addEventListener("click", (event) => {
    showSelection(entry);
    if (wideLayout.matches) {
      if (event.detail === 0) desktopDetail.querySelector(".reader-title").focus({ preventScroll: true });
      return;
    }
    mobileDetail.replaceChildren(detail(entry, true));
    button.focus({ preventScroll: true });
    readerDialog.showModal();
    readerDialog.scrollTop = 0;
  });
  return node;
}

function renderCategories() {
  const counts = new Map([["all", prepared.length]]);
  for (const { entry } of prepared) {
    counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1);
  }
  const options = Object.entries(categories).map(([key, text]) => {
    const option = document.createElement("div");
    option.className = "category-option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "category";
    input.value = key;
    input.id = "category-" + key;
    input.className = "category-input";
    input.defaultChecked = key === "all";
    const label = document.createElement("label");
    label.htmlFor = input.id;
    label.className = "category-label";
    const count = document.createElement("span");
    count.className = "facet-count";
    count.textContent = counts.get(key) ?? 0;
    label.append(text + " ", count);
    option.append(input, label);
    return option;
  });
  categoryContainer.replaceChildren(...options);
}

function render({ updateUrl = false } = {}) {
  const term = query.value.trim();
  const selection = form.elements.category.value || "all";
  const words = normalize(term).split(" ").filter(Boolean);
  const matches = prepared.filter(({ entry, searchText }) =>
    (selection === "all" || entry.category === selection) &&
    words.every((word) => searchText.includes(word))
  );
  if (words.length) {
    const titleMatches = (item) => words.every((word) => item.title.includes(word));
    matches.sort((a, b) => Number(titleMatches(b)) - Number(titleMatches(a)));
  }
  results.replaceChildren(...matches.map(row));
  const match = matches.find(({ entry }) => entry.id === selectedEntry?.id);
  showSelection((match ?? matches[0])?.entry ?? null);
  results.parentElement.scrollTop = 0;
  empty.hidden = matches.length > 0;
  const scope = selection === "all" ? "" : categories[selection] + " · ";
  status.textContent = scope + "找到 " + matches.length + " 条资料";

  if (updateUrl) {
    const url = new URL(location.href);
    if (term) url.searchParams.set("q", term);
    else url.searchParams.delete("q");
    if (selection === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", selection);
    url.hash = "library";
    if (url.href !== location.href) history.replaceState(null, "", url);
  }
}

function restoreFilters() {
  const params = new URLSearchParams(location.search);
  query.value = params.get("q") ?? "";
  const category = params.get("category");
  form.elements.category.value = Object.hasOwn(categories, category) ? category : "all";
  render();
}

function applyFilters() {
  clearTimeout(inputTimer);
  render({ updateUrl: true });
}

function queueFilters() {
  clearTimeout(inputTimer);
  inputTimer = setTimeout(applyFilters, 250);
}

async function loadCatalog(restoreFocus = false) {
  loading.hidden = false;
  loadError.hidden = true;
  status.textContent = "";
  try {
    const response = await fetch(new URL("../resources.json", import.meta.url), { cache: "no-cache" });
    if (!response.ok) throw new Error("Catalog request failed: " + response.status);
    const catalog = await response.json();
    prepared = catalog.resources.map(prepare).sort((a, b) => b.entry.date.localeCompare(a.entry.date));
    document.querySelector("#total-resources").textContent = prepared.length;
    document.querySelector("#total-code").textContent = prepared.filter(({ entry }) => entry.github).length;
    const date = document.querySelector("#as-of");
    date.dateTime = catalog.as_of;
    date.textContent = catalog.as_of;
    renderCategories();
    restoreFilters();
    document.querySelector("#snapshot").hidden = false;
    form.hidden = false;
    // An anchor jump can be clamped before the results increase the page height.
    if (location.hash === "#library" && libraryHeading.getBoundingClientRect().top > 0) {
      libraryHeading.scrollIntoView();
    }
    if (restoreFocus) query.focus({ preventScroll: true });
  } catch (error) {
    console.error(error);
    form.hidden = true;
    results.replaceChildren();
    showSelection(null);
    empty.hidden = true;
    status.textContent = "资料暂时加载失败。";
    loadError.hidden = false;
    if (restoreFocus) retry.focus({ preventScroll: true });
  } finally {
    loading.hidden = true;
  }
}

query.addEventListener("input", (event) => {
  if (!event.isComposing) queueFilters();
});
query.addEventListener("compositionstart", () => clearTimeout(inputTimer));
query.addEventListener("compositionend", queueFilters);
form.addEventListener("change", (event) => {
  if (event.target.name === "category") applyFilters();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  applyFilters();
});
form.addEventListener("reset", (event) => {
  event.preventDefault();
  query.value = "";
  form.elements.category.value = "all";
  applyFilters();
  query.focus({ preventScroll: true });
});
retry.addEventListener("click", () => loadCatalog(true));
backToResult.addEventListener("click", () => results.querySelector('button[aria-pressed="true"]')?.focus());
readerDialog.addEventListener("close", () => {
  if (!readerDialog.open) mobileDetail.replaceChildren();
});
wideLayout.addEventListener("change", () => {
  if (wideLayout.matches && readerDialog.open) readerDialog.close();
  updateRowControls();
});
window.addEventListener("popstate", () => {
  if (form.hidden) return;
  clearTimeout(inputTimer);
  if (readerDialog.open) readerDialog.close();
  restoreFilters();
});
loadCatalog();
