import { createRelatedReading } from "./related-reading.js";

const categories = {
  all: "全部分类",
  implementation: "落地项目",
  "agent-rsi": "Agent 自改写",
  "model-harness": "模型与 harness",
  engineering: "工具与实验",
  evaluation: "评测与环境",
  sharing: "公开分享",
  "technical-guide": "技术方案",
  research: "研究论文",
  community: "社区资料",
};
const pageSize = 12;
const topicLabels = {
  training: "自训练与纠错",
  agents: "Agent 工作流与记忆",
  evaluation: "自动科研与评测",
};
const trackLabels = {
  main: "主会",
  findings: "Findings",
  workshop: "工作坊",
  benchmarks: "基准赛道",
  industry: "行业赛道",
};
const communityPlatformLabels = {
  zhihu: "知乎",
  csdn: "CSDN",
  juejin: "掘金",
  segmentfault: "SegmentFault 思否",
  v2ex: "V2EX",
  "langchain-cn": "LangChain 中文社区",
  aliyun: "阿里云开发者社区",
  cnblogs: "博客园",
  "hacker-news": "Hacker News",
  reddit: "Reddit",
  "hugging-face": "Hugging Face",
};
const communityTypeLabels = {
  experiment: "实测",
  tutorial: "教程",
  "source-guide": "源码导读",
  retrospective: "团队复盘",
  discussion: "讨论",
};
const communityRegionLabels = { domestic: "国内", overseas: "海外" };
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
  comparison: "评测对照表",
  reproduction: "复跑说明",
  recording: "实录",
  transcript: "逐字稿",
  companion: "配套材料",
};
const recommendations = [
  { id: "autoresearch", title: "Karpathy AutoResearch", featured: true },
  { id: "rrsi", title: "Google RRSI" },
  { id: "recurscibench", title: "RecurSciBench" },
  { id: "agent-lightning", title: "Agent Lightning" },
];
const projectCategories = new Set(["implementation", "engineering", "agent-rsi", "model-harness"]);

const cover = document.querySelector(".cover");
const motionToggle = document.querySelector("#motion-toggle");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const form = document.querySelector("#filters");
const libraryHeading = document.querySelector("#library");
const query = document.querySelector("#query");
const category = document.querySelector("#category");
const categoryNavigation = document.querySelector("#category-navigation");
const categoryLinks = document.querySelector("#category-links");
const paperTopic = document.querySelector("#paper-topic");
const conference = document.querySelector("#conference");
const conferenceYear = document.querySelector("#conference-year");
const conferenceTrack = document.querySelector("#conference-track");
const paperFilters = [paperTopic, conference, conferenceYear, conferenceTrack];
const communityRegion = document.querySelector("#community-region");
const communityPlatform = document.querySelector("#community-platform");
const communityType = document.querySelector("#community-type");
const communityPeriod = document.querySelector("#community-period");
const communitySort = document.querySelector("#community-sort");
const communityFilters = [communityRegion, communityPlatform, communityType, communityPeriod, communitySort];
const filterGroups = [
  { category: "research", fieldset: document.querySelector("#paper-filters"), inputs: paperFilters },
  { category: "community", fieldset: document.querySelector("#community-filters"), inputs: communityFilters },
];
const facetInputs = filterGroups.flatMap(({ inputs }) => inputs);
const advancedFilters = document.querySelector("#advanced-filters");
const filterSummary = document.querySelector("#filter-summary");
const filterSummaryCount = document.querySelector("#filter-summary-count");
const compactFilters = matchMedia("(max-width: 46.99rem)");
const activeFilters = document.querySelector("#active-filters");
const filterSuggestions = document.querySelector("#filter-suggestions");
const results = document.querySelector("#results");
const pagination = document.querySelector("#pagination");
const pageLinks = document.querySelector("#page-links");
const resultTemplates = {
  paper: document.querySelector("#paper-result-template"),
  project: document.querySelector("#project-result-template"),
  community: document.querySelector("#community-result-template"),
  default: document.querySelector("#result-template"),
};
const pickTemplate = document.querySelector("#pick-template");
const featureTemplate = document.querySelector("#feature-template");
const detailTemplate = document.querySelector("#detail-template");
const readerDialog = document.querySelector("#reader-dialog");
const readerBody = document.querySelector("#reader-body");
const status = document.querySelector("#result-status");
const loading = document.querySelector("#loading");
const empty = document.querySelector("#empty");
const loadError = document.querySelector("#load-error");
const retry = document.querySelector("#retry");
let prepared = [];
let entriesById = new Map();
let relatedTopics = [];
let catalogTimezone;
let inputTimer;
let motionEnabled = true;

function updateCoverMotion() {
  const active = motionEnabled && !reducedMotion.matches;
  cover.dataset.motion = active ? "on" : "off";
  motionToggle.setAttribute("aria-pressed", String(active));
  motionToggle.hidden = reducedMotion.matches;
}

function normalize(value) {
  return value.normalize("NFKC").toLowerCase().trim().replace(/[\s\p{Pd}_]+/gu, " ");
}

function entryCategoryLabel(entry) {
  const label = categories[entry.category];
  const type = communityTypeLabels[entry.community?.type];
  return type ? label + " · " + type : label;
}

function communityPlatformLabel(platform) {
  return Object.hasOwn(communityPlatformLabels, platform) ? communityPlatformLabels[platform] : platform;
}

function prepare(entry) {
  const title = normalize(entry.title);
  const searchText = normalize([
    entry.title, entry.id, entryCategoryLabel(entry), entry.summary,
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

function detail(entry) {
  const node = detailTemplate.content.firstElementChild.cloneNode(true);
  const mainUrl = sourceUrl(entry.url);
  node.querySelector(".reader-category").textContent = entryCategoryLabel(entry);
  const date = node.querySelector(".reader-date");
  date.dateTime = entry.date;
  date.textContent = entry.date + " · " + dateLabels[entry.date_basis];

  const heading = node.querySelector(".reader-title");
  heading.textContent = entry.title;
  if (entry.language) heading.lang = entry.language;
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
  node.append(...createRelatedReading(entry, entriesById, relatedTopics, sourceUrl));
  return node;
}

function configureReaderButton(button, entry, title = entry.title) {
  const text = button.firstElementChild;
  text.textContent = title;
  if (entry.language) text.lang = entry.language;
  button.addEventListener("click", () => {
    readerBody.replaceChildren(detail(entry));
    button.focus({ preventScroll: true });
    readerDialog.showModal();
    readerDialog.scrollTop = 0;
  });
}

function renderPicks() {
  const list = document.querySelector("#picks");
  const nodes = [];
  for (const pick of recommendations) {
    const entry = entriesById.get(pick.id);
    if (!entry) continue;
    const template = pick.featured ? featureTemplate : pickTemplate;
    const node = template.content.firstElementChild.cloneNode(true);
    node.dataset.category = entry.category;
    node.querySelector(".pick-category").textContent = entryCategoryLabel(entry);
    node.querySelector(".pick-summary").textContent = pick.featured ? entry.summary : entry.what_changes;
    if (pick.featured) {
      node.querySelector(".feature-source").textContent = entry.github
        ? "GitHub · " + entry.github.full_name
        : entry.publisher ?? "";
      const relatedCount = node.querySelector(".feature-related-count");
      const topic = relatedTopics.find(item => item.entries.some(member => member.id === entry.id));
      if (topic?.entries.length > 1) {
        relatedCount.textContent = topic.entries.length - 1 + " 条关联资料";
        relatedCount.hidden = false;
      }
    }
    configureReaderButton(node.querySelector(".pick-button"), entry, pick.title);
    nodes.push(node);
  }
  list.replaceChildren(...nodes);
  document.querySelector("#recommended").hidden = nodes.length === 0;
}

function resultLayout(entry) {
  if (entry.category === "research") return "paper";
  if (entry.category === "community" && entry.community) return "community";
  if (projectCategories.has(entry.category) && entry.github) return "project";
  return "default";
}

function fillPaperCard(node, entry) {
  const venue = entry.conference;
  const preprint = entry.date_basis === "paper_v1";
  node.querySelector(".entry-venue").textContent = venue?.name ?? (preprint ? "预印本" : "研究论文");
  let author = entry.publisher;
  if (venue) {
    const year = node.querySelector(".entry-venue-year");
    year.textContent = venue.year;
    year.hidden = false;
    const track = node.querySelector(".entry-track");
    track.textContent = trackLabels[venue.track];
    track.hidden = false;
    const venuePrefix = venue.name + " " + venue.year;
    const separator = author?.indexOf(" · ") ?? -1;
    if (author?.startsWith(venuePrefix) && separator !== -1) author = author.slice(separator + 3);
  }
  if (author) {
    const byline = node.querySelector(".entry-paper-author");
    byline.textContent = author;
    byline.hidden = false;
  }
  node.querySelector(".entry-topic").textContent = topicLabels[entry.topic];
}

function fillProjectCard(node, entry) {
  const repo = entry.github;
  node.querySelector(".entry-category").textContent = entryCategoryLabel(entry);
  node.querySelector(".entry-project-target dd").textContent = entry.what_changes;
  const link = node.querySelector(".entry-repo");
  link.href = sourceUrl(entry.url);
  link.querySelector("code").textContent = repo.full_name;
  node.querySelector(".entry-license").textContent = repo.license === "pending" ? "许可待补充" : repo.license;
  if (repo.latest_release) {
    const version = node.querySelector(".entry-version");
    version.textContent = repo.latest_release.tag;
    version.hidden = false;
  }
}

function fillCommunityCard(node, entry) {
  const platform = communityPlatformLabel(entry.community.platform);
  node.querySelector(".entry-platform").textContent = platform;
  node.querySelector(".entry-region").textContent = communityRegionLabels[entry.community.region];
  node.querySelector(".entry-type").textContent = communityTypeLabels[entry.community.type];
  if (entry.publisher) {
    const byline = node.querySelector(".entry-byline");
    const prefix = platform + " · ";
    byline.textContent = entry.publisher.startsWith(prefix) ? entry.publisher.slice(prefix.length) : entry.publisher;
    byline.hidden = false;
  }
}

function row({ entry }) {
  const layout = resultLayout(entry);
  const node = resultTemplates[layout].content.firstElementChild.cloneNode(true);
  node.dataset.category = entry.category;
  const date = node.querySelector(".entry-date");
  date.dateTime = entry.date;
  const dateLabel = layout === "paper" && entry.date_basis === "paper_v1" ? "预印本首发" : dateLabels[entry.date_basis];
  date.textContent = entry.date + " · " + dateLabel;
  node.querySelector(".entry-summary").textContent = entry.summary;
  if (layout === "paper") fillPaperCard(node, entry);
  else if (layout === "project") fillProjectCard(node, entry);
  else if (layout === "community") fillCommunityCard(node, entry);
  else {
    node.querySelector(".entry-category").textContent = entryCategoryLabel(entry);
    node.querySelector(".entry-source").textContent = entry.github
      ? "GitHub · " + entry.github.full_name
      : entry.publisher ?? new URL(entry.url).hostname.replace(/^www\./, "");
  }
  configureReaderButton(node.querySelector(".entry-button"), entry);
  return node;
}

function renderCategories() {
  const counts = new Map([["all", prepared.length]]);
  for (const { entry } of prepared) {
    counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1);
  }
  const options = Object.entries(categories).map(([key, label]) =>
    new Option(label + "（" + (counts.get(key) ?? 0) + "）", key)
  );
  category.replaceChildren(...options);

  const groups = [
    ["all"],
    ["research", "evaluation"],
    ["implementation", "engineering", "agent-rsi", "model-harness"],
    ["community", "sharing", "technical-guide"],
  ];
  const starts = new Set(groups.slice(1).map(group => group[0]));
  const orderedCategories = new Set([...groups.flat(), ...Object.keys(categories)]);
  const links = [...orderedCategories].map(key => {
    const item = document.createElement("li");
    item.classList.toggle("category-group-start", starts.has(key));
    const link = document.createElement("a");
    link.className = "category-link";
    link.dataset.category = key;
    const label = document.createElement("span");
    label.textContent = categories[key];
    const count = document.createElement("span");
    count.className = "category-count";
    count.textContent = counts.get(key) ?? 0;
    link.append(label, " ", count);
    item.append(link);
    return item;
  });
  categoryLinks.replaceChildren(...links);
  categoryNavigation.hidden = false;
  return counts;
}

function updateCategoryNavigation(term, selection) {
  for (const link of categoryLinks.querySelectorAll("a")) {
    const target = link.dataset.category;
    const url = urlForPage(catalogUrl(term, target), 1);
    for (const group of filterGroups) {
      if (group.category === target) continue;
      for (const filter of group.inputs) url.searchParams.delete(filter.name);
    }
    link.href = url.href;
    if (target === selection) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

function renderPaperFilterOptions() {
  const conferences = prepared
    .filter(({ entry }) => entry.category === "research" && entry.conference)
    .map(({ entry }) => entry.conference);
  const names = [...new Set(conferences.map(({ name }) => name))].sort();
  const years = [...new Set(conferences.map(({ year }) => year))].sort((a, b) => b - a);
  const tracks = new Set(conferences.map(({ track }) => track));
  paperTopic.replaceChildren(
    new Option("全部主题", ""),
    ...Object.entries(topicLabels).map(([topic, label]) => new Option(label, topic))
  );
  conference.replaceChildren(
    new Option("全部会议", ""),
    ...names.map(name => new Option(name, name))
  );
  conferenceYear.replaceChildren(
    new Option("全部年份", ""),
    ...years.map(year => new Option(year, year))
  );
  conferenceTrack.replaceChildren(
    new Option("全部赛道", ""),
    ...Object.entries(trackLabels)
      .filter(([track]) => tracks.has(track))
      .map(([track, label]) => new Option(label, track))
  );
}

function renderCommunityPlatformOptions(selected = communityPlatform.value) {
  const region = communityRegion.value;
  const available = new Set();
  for (const { entry } of prepared) {
    const source = entry.community;
    if (source && (!region || source.region === region)) available.add(source.platform);
  }
  const options = [...available].map(platform => [
    platform,
    communityPlatformLabel(platform),
  ]).sort(([, a], [, b]) => a.localeCompare(b, "zh-CN"));
  communityPlatform.replaceChildren(
    new Option("全部平台", ""),
    ...options.map(([platform, label]) => new Option(label, platform))
  );
  communityPlatform.value = available.has(selected) ? selected : "";
}

function publicationDateRange(months, timeZone) {
  const now = Date.now();
  if (globalThis.Temporal) {
    const end = Temporal.Instant.fromEpochMilliseconds(now).toZonedDateTimeISO(timeZone).toPlainDate();
    const start = end.subtract({ months }, { overflow: "constrain" });
    return { start: start.toString(), end: end.toString() };
  }

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const { year, month, day } = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  // Day zero is the last day of the preceding month. Use UTC for calendar arithmetic.
  const start = new Date(Date.UTC(Number(year), Number(month) - months, 0));
  start.setUTCDate(Math.min(Number(day), start.getUTCDate()));
  return { start: start.toISOString().slice(0, 10), end: year + "-" + month + "-" + day };
}

function catalogUrl(term, selection) {
  const url = new URL(location.href);
  const params = { q: term, category: selection === "all" ? "" : selection };
  for (const filter of facetInputs) params[filter.name] = filter.value;
  for (const [key, value] of Object.entries(params)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  url.hash = "library";
  return url;
}

function urlForPage(baseUrl, page) {
  const url = new URL(baseUrl);
  if (page === 1) url.searchParams.delete("page");
  else url.searchParams.set("page", page);
  return url;
}

function pageItem(baseUrl, page, text, label, current = false) {
  const item = document.createElement("li");
  const control = document.createElement(page === null ? "span" : "a");
  control.className = "page-control";
  control.textContent = text;
  if (page === null) {
    item.setAttribute("aria-hidden", "true");
  } else {
    control.href = urlForPage(baseUrl, page).href;
    control.dataset.page = page;
    control.setAttribute("aria-label", label);
    if (current) control.setAttribute("aria-current", "page");
  }
  item.append(control);
  return item;
}

function renderPagination(baseUrl, page, totalPages) {
  pagination.hidden = totalPages < 2;
  if (pagination.hidden) {
    pageLinks.replaceChildren();
    return;
  }

  const firstNearby = Math.max(1, Math.min(page - 1, totalPages - 2));
  const numbers = totalPages <= 5
    ? Array.from({ length: totalPages }, (_, index) => index + 1)
    : [...new Set([1, firstNearby, firstNearby + 1, firstNearby + 2, totalPages])];
  const items = [pageItem(baseUrl, page > 1 ? page - 1 : null, "‹", "上一页")];
  let previous = 0;
  for (const number of numbers) {
    if (number - previous > 1) {
      const gap = document.createElement("li");
      gap.className = "page-gap";
      gap.setAttribute("aria-hidden", "true");
      gap.textContent = "…";
      items.push(gap);
    }
    items.push(pageItem(baseUrl, number, number, "第 " + number + " 页", number === page));
    previous = number;
  }
  items.push(pageItem(baseUrl, page < totalPages ? page + 1 : null, "›", "下一页"));
  pageLinks.replaceChildren(...items);
}

function readFilterConditions(term, selection, words) {
  const months = Number.parseInt(communityPeriod.value, 10);
  const dateRange = months ? publicationDateRange(months, catalogTimezone) : null;
  return [
    [query, term, ({ searchText }) => words.every(word => searchText.includes(word))],
    [category, selection === "all" ? "" : selection, ({ entry }, value) => entry.category === value],
    [paperTopic, paperTopic.value, ({ entry }, value) => entry.topic === value],
    [conference, conference.value, ({ entry }, value) => entry.conference?.name === value],
    [conferenceYear, conferenceYear.value, ({ entry }, value) => entry.conference?.year === Number(value)],
    [conferenceTrack, conferenceTrack.value, ({ entry }, value) => entry.conference?.track === value],
    [communityRegion, communityRegion.value, ({ entry }, value) => entry.community?.region === value],
    [communityPlatform, communityPlatform.value, ({ entry }, value) => entry.community?.platform === value],
    [communityType, communityType.value, ({ entry }, value) => entry.community?.type === value],
    [communityPeriod, dateRange ? communityPeriod.value : "", ({ entry }) =>
      entry.date >= dateRange.start && entry.date <= dateRange.end],
  ].filter(([, value]) => value);
}

function matchesFilters(item, conditions) {
  return conditions.every(([, value, test]) => test(item, value));
}

function filterLabel(input, value) {
  if (input === query) return "关键词「" + value + "」";
  if (input === category) return categories[value];
  const label = input.selectedOptions[0]?.textContent ?? value;
  return input === communitySort ? "排序 · " + label : label;
}

function filterButton(input, text, className) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.dataset.filter = input.name;
  button.textContent = text;
  return button;
}

function renderActiveFilters(conditions) {
  const chips = [...conditions];
  if (communitySort.value) chips.push([communitySort, communitySort.value]);
  const items = chips.map(([input, value]) => {
    const label = filterLabel(input, value);
    const button = filterButton(input, label, "filter-chip");
    button.setAttribute("aria-label", "移除 " + label);
    const symbol = document.createElement("span");
    symbol.setAttribute("aria-hidden", "true");
    symbol.textContent = "×";
    button.append(symbol);
    const item = document.createElement("li");
    item.append(button);
    return item;
  });
  activeFilters.replaceChildren(...items);
  activeFilters.hidden = items.length === 0;
  const count = facetInputs.filter(input => input.value).length;
  filterSummaryCount.textContent = "已选 " + count + " 项";
  filterSummaryCount.hidden = count === 0;
}

function renderFilterSuggestions(conditions, hasMatches) {
  const items = [];
  if (!hasMatches) {
    const hasFacets = conditions.some(([input]) => facetInputs.includes(input));
    for (const [input, value] of conditions) {
      if (input === category && hasFacets) continue;
      const remaining = conditions.filter(([control]) => control !== input);
      const count = prepared.filter(item => matchesFilters(item, remaining)).length;
      if (!count) continue;
      const text = "移除 " + filterLabel(input, value) + " · " + count + " 条";
      const item = document.createElement("li");
      item.append(filterButton(input, text, "filter-suggestion"));
      items.push(item);
    }
  }
  filterSuggestions.replaceChildren(...items);
  filterSuggestions.hidden = items.length === 0;
}

function syncFilterDisclosure() {
  const compact = compactFilters.matches;
  const focused = document.activeElement;
  advancedFilters.open = !compact || advancedFilters.contains(focused);
  if (!compact && focused === filterSummary) {
    const group = filterGroups.find(item => item.category === category.value);
    (group?.inputs[0] ?? category).focus({ preventScroll: true });
  }
  filterSummary.hidden = !compact;
}

function render({ requestedPage = 1, historyAction } = {}) {
  const term = query.value.trim();
  const selection = category.value || "all";
  const activeGroup = filterGroups.find(group => group.category === selection);
  advancedFilters.hidden = !activeGroup;
  for (const group of filterGroups) {
    const active = group === activeGroup;
    group.fieldset.hidden = !active;
    group.fieldset.disabled = !active;
    if (!active) {
      for (const filter of group.inputs) filter.value = "";
    }
  }
  const words = normalize(term).split(" ").filter(Boolean);
  const conditions = readFilterConditions(term, selection, words);
  const matches = prepared.filter(item => matchesFilters(item, conditions));
  if (communitySort.value === "oldest") {
    matches.sort((a, b) => a.entry.date.localeCompare(b.entry.date));
  } else if (selection !== "community" && words.length) {
    const titleMatches = (item) => words.every((word) => item.title.includes(word));
    matches.sort((a, b) => Number(titleMatches(b)) - Number(titleMatches(a)));
  }
  const totalPages = Math.ceil(matches.length / pageSize);
  const page = Math.min(requestedPage, Math.max(1, totalPages));
  const start = (page - 1) * pageSize;
  results.dataset.scope = selection;
  results.replaceChildren(...matches.slice(start, start + pageSize).map(row));
  empty.hidden = matches.length > 0;
  const scope = selection === "all" ? "" : categories[selection] + " · ";
  const progress = totalPages > 1 ? " · 第 " + page + " / " + totalPages + " 页" : "";
  status.textContent = scope + "找到 " + matches.length + " 条资料" + progress;
  renderActiveFilters(conditions);
  renderFilterSuggestions(conditions, matches.length > 0);
  updateCategoryNavigation(term, selection);

  const baseUrl = catalogUrl(term, selection);
  renderPagination(baseUrl, page, totalPages);
  if (historyAction) {
    const url = urlForPage(baseUrl, page);
    if (url.href !== location.href) {
      if (historyAction === "push") history.pushState(null, "", url);
      else history.replaceState(null, "", url);
    }
  }
}

function restoreFilters() {
  const params = new URLSearchParams(location.search);
  query.value = params.get("q") ?? "";
  const selection = params.get("category");
  category.value = Object.hasOwn(categories, selection) ? selection : "all";
  for (const filter of facetInputs) {
    if (filter === communityPlatform) continue;
    filter.value = params.get(filter.name) ?? "";
    if (filter.selectedIndex === -1) filter.value = "";
  }
  renderCommunityPlatformOptions(params.get("platform") ?? "");
  const page = Number(params.get("page"));
  render({ requestedPage: Number.isSafeInteger(page) && page > 0 ? page : 1 });
}

function applyFilters() {
  clearTimeout(inputTimer);
  render({ historyAction: "replace" });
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
    catalogTimezone = catalog.timezone ?? "Asia/Shanghai";
    entriesById = new Map(catalog.resources.map(entry => [entry.id, entry]));
    relatedTopics = catalog.related_topics ?? [];
    prepared = catalog.resources.map(prepare).sort((a, b) => b.entry.date.localeCompare(a.entry.date));
    document.querySelector("#total-code").textContent = prepared.filter(({ entry }) => entry.github).length;
    const date = document.querySelector("#as-of");
    date.dateTime = catalog.as_of;
    date.textContent = catalog.as_of;
    renderPicks();
    const counts = renderCategories();
    document.querySelector("#total-resources").textContent = counts.get("all");
    document.querySelector("#total-papers").textContent = counts.get("research") ?? 0;
    document.querySelector("#total-evaluations").textContent = counts.get("evaluation") ?? 0;
    document.querySelector("#total-community").textContent = counts.get("community") ?? 0;
    renderPaperFilterOptions();
    communityType.replaceChildren(
      new Option("全部类型", ""),
      ...Object.entries(communityTypeLabels).map(([type, label]) => new Option(label, type))
    );
    restoreFilters();
    document.querySelector("#snapshot").hidden = false;
    form.hidden = false;
    // Async content can enlarge the page after the browser's first anchor jump.
    if (location.hash === "#library" && libraryHeading.getBoundingClientRect().top > 0) {
      libraryHeading.scrollIntoView();
    }
    if (restoreFocus) query.focus({ preventScroll: true });
  } catch (error) {
    console.error(error);
    form.hidden = true;
    categoryNavigation.hidden = true;
    results.replaceChildren();
    activeFilters.hidden = true;
    pagination.hidden = true;
    empty.hidden = true;
    status.textContent = "资料暂时加载失败。";
    loadError.hidden = false;
    if (restoreFocus) retry.focus({ preventScroll: true });
  } finally {
    loading.hidden = true;
  }
}

motionToggle.addEventListener("click", () => {
  motionEnabled = !motionEnabled;
  updateCoverMotion();
});
reducedMotion.addEventListener("change", updateCoverMotion);
updateCoverMotion();

compactFilters.addEventListener("change", syncFilterDisclosure);
syncFilterDisclosure();

query.addEventListener("input", (event) => {
  if (!event.isComposing) queueFilters();
});
query.addEventListener("compositionstart", () => clearTimeout(inputTimer));
query.addEventListener("compositionend", queueFilters);
category.addEventListener("change", () => {
  if (category.value === "community") renderCommunityPlatformOptions();
  applyFilters();
});
categoryNavigation.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0 ||
    event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const link = event.target.closest("a[data-category]");
  if (!link) return;
  event.preventDefault();
  category.value = link.dataset.category;
  if (category.value === "community") renderCommunityPlatformOptions();
  clearTimeout(inputTimer);
  render({ historyAction: "push" });
  link.focus({ preventScroll: true });
  libraryHeading.scrollIntoView();
});
communityRegion.addEventListener("change", () => {
  renderCommunityPlatformOptions();
  applyFilters();
});
for (const filter of facetInputs) {
  if (filter !== communityRegion) filter.addEventListener("change", applyFilters);
}
for (const container of [activeFilters, filterSuggestions]) {
  container.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    const input = form.elements.namedItem(button.dataset.filter);
    const index = Array.from(activeFilters.querySelectorAll("button")).indexOf(button);
    input.value = input === category ? "all" : "";
    if (input === communityRegion) renderCommunityPlatformOptions();
    applyFilters();
    const remaining = [...activeFilters.querySelectorAll("button")];
    (remaining[Math.max(index, 0)] ?? remaining.at(-1) ?? query).focus({ preventScroll: true });
  });
}
pagination.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0 ||
    event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const link = event.target.closest("a[data-page]");
  if (!link) return;
  event.preventDefault();
  clearTimeout(inputTimer);
  render({ requestedPage: Number(link.dataset.page), historyAction: "push" });
  libraryHeading.focus({ preventScroll: true });
  libraryHeading.scrollIntoView();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  applyFilters();
});
form.addEventListener("reset", (event) => {
  event.preventDefault();
  query.value = "";
  category.value = "all";
  applyFilters();
  query.focus({ preventScroll: true });
});
retry.addEventListener("click", () => loadCatalog(true));
readerDialog.addEventListener("close", () => {
  if (!readerDialog.open) readerBody.replaceChildren();
});
window.addEventListener("popstate", () => {
  if (form.hidden) return;
  clearTimeout(inputTimer);
  if (readerDialog.open) readerDialog.close();
  restoreFilters();
});
loadCatalog();
