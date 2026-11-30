export function createRelatedReading(entry, entriesById, topics, sourceUrl) {
  const sections = [];
  for (const topic of topics) {
    if (!topic.entries.some(member => member.id === entry.id)) continue;
    const list = document.createElement("ul");
    list.setAttribute("role", "list");

    for (const member of topic.entries) {
      if (member.id === entry.id) continue;
      const resource = entriesById.get(member.id);
      if (!resource) continue;
      let href;
      try {
        href = sourceUrl(resource.url);
      } catch {
        continue;
      }

      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = href;
      const label = document.createElement("span");
      label.className = "reader-related-label";
      label.textContent = member.label;
      const title = document.createElement("span");
      title.className = "reader-related-title";
      title.textContent = resource.title;
      if (resource.language) title.lang = resource.language;
      link.append(label, " ", title);

      const evidence = document.createElement("p");
      evidence.textContent = member.evidence;
      item.append(link, evidence);
      list.append(item);
    }

    if (!list.childElementCount) continue;
    const section = document.createElement("section");
    section.className = "reader-related";
    const heading = document.createElement("h2");
    heading.id = "reader-topic-" + topic.id;
    heading.textContent = topic.title;
    section.setAttribute("aria-labelledby", heading.id);
    section.append(heading, list);
    sections.push(section);
  }
  return sections;
}
