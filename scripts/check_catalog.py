"""Check the catalog and its README without network access."""

import json
import re
from datetime import date
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
CATEGORIES = {
    "agent-rsi", "model-harness", "engineering", "evaluation", "research",
    "implementation", "sharing", "technical-guide", "community",
}
DATE_BASES = {"paper_v1", "released", "repo_created", "published", "event"}
CONFERENCE_TRACKS = ("main", "findings", "workshop", "benchmarks", "industry")
PAPER_TOPICS = ("training", "agents", "evaluation")
COMMUNITY_REGIONS = ("domestic", "overseas")
COMMUNITY_TYPES = ("experiment", "tutorial", "source-guide", "retrospective", "discussion")


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def https_url(value):
    parts = urlsplit(value)
    return parts.scheme == "https" and bool(parts.hostname)


def check_conference(entry):
    item_id = entry["id"]
    conference = entry["conference"]
    require(entry["category"] == "research", f"{item_id}: conference outside research")
    require(isinstance(conference, dict), f"{item_id}: invalid conference")
    name = conference.get("name")
    year = conference.get("year")
    require(isinstance(name, str) and name.strip(), f"{item_id}: invalid conference name")
    require(type(year) is int and 1000 <= year <= 9999, f"{item_id}: invalid conference year")
    require(conference.get("track") in CONFERENCE_TRACKS, f"{item_id}: invalid conference track")


def check_community(entry):
    item_id = entry["id"]
    community = entry.get("community")
    require(isinstance(community, dict), f"{item_id}: missing or invalid community metadata")
    require(community.get("region") in COMMUNITY_REGIONS, f"{item_id}: invalid community region")
    require(community.get("type") in COMMUNITY_TYPES, f"{item_id}: invalid community type")
    platform = community.get("platform")
    require(
        isinstance(platform, str) and re.fullmatch(r"[a-z][a-z0-9]*(?:-[a-z0-9]+)*", platform),
        f"{item_id}: invalid community platform",
    )


def main():
    catalog = json.loads((ROOT / "resources.json").read_text(encoding="utf-8"))
    cutoff = date.fromisoformat(catalog["as_of"])
    resources = catalog["resources"]
    ids = set()
    urls = set()
    repositories = {}
    for entry in resources:
        item_id = entry["id"]
        require(re.fullmatch(r"[a-z0-9-]+", item_id), f"Invalid ID: {item_id}")
        require(item_id not in ids, f"Duplicate ID: {item_id}")
        ids.add(item_id)
        url = entry["url"]
        require(https_url(url) and url not in urls, f"{item_id}: invalid or duplicate URL")
        urls.add(url)
        require(entry["category"] in CATEGORIES, f"{item_id}: invalid category")
        require(entry["date_basis"] in DATE_BASES, f"{item_id}: invalid date basis")
        require(date.fromisoformat(entry["date"]) <= cutoff, f"{item_id}: date after cutoff")
        for field in ("title", "summary", "what_changes", "evidence_scope"):
            require(entry[field].strip(), f"{item_id}: missing {field}")
        if entry["category"] == "research":
            require(entry.get("topic") in PAPER_TOPICS, f"{item_id}: missing or invalid paper topic")
        else:
            require("topic" not in entry, f"{item_id}: paper topic outside research")
        if "conference" in entry:
            check_conference(entry)
        if entry["category"] == "community":
            check_community(entry)
        else:
            require("community" not in entry, f"{item_id}: community metadata outside community")
        source_urls = [entry["date_evidence"], *entry.get("sources", {}).values()]
        if entry["category"] == "implementation":
            require("github" in entry, f"{item_id}: implementation without a code repository")
            require(
                {"docs", "example"} & entry.get("sources", {}).keys(),
                f"{item_id}: implementation without documentation or example",
            )
        if "github" in entry:
            repo = entry["github"]
            require(url == f"https://github.com/{repo['full_name']}", f"{item_id}: GitHub URL mismatch")
            require(type(repo["stars"]) is int and repo["stars"] >= 0, f"{item_id}: invalid stars")
            require(date.fromisoformat(repo["stars_as_of"]) <= cutoff, f"{item_id}: invalid star date")
            require(repo["license"].strip(), f"{item_id}: missing license status")
            source_urls.extend([repo["license_evidence"], repo["default_branch_commit"]["url"]])
            if "latest_release" in repo:
                source_urls.append(repo["latest_release"]["url"])
            repositories[url] = repo["stars"]
        require(all(https_url(source) for source in source_urls), f"{item_id}: invalid evidence URL")

    for refresh in catalog["refresh_history"]:
        require(date.fromisoformat(refresh["date"]) <= cutoff, "Refresh date after cutoff")
        require(set(refresh["added"]) <= ids, "Unknown ID in refresh history")

    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    require(f"**{len(resources)} 条资料**" in readme, "README resource count differs from catalog")
    require(f"**{len(repositories)} 个公开代码入口**" in readme, "README code count differs from catalog")
    require(cutoff.isoformat() in readme, "README cutoff differs from catalog")
    for url, stars in re.findall(r"\]\((https://github\.com/[^)]+)\) \| ([0-9,]+) \|", readme):
        require(repositories.get(url) == int(stars.replace(",", "")), f"Star count mismatch: {url}")

    for document in ROOT.glob("*.md"):
        for target in re.findall(r"\]\(([^\s)]+)\)", document.read_text(encoding="utf-8")):
            parts = urlsplit(target)
            if not parts.scheme and parts.path:
                path = document.parent / unquote(parts.path)
                require(path.exists(), f"{document.name}: missing {target}")

    print(f"Checked {len(resources)} resources, {len(repositories)} GitHub repositories, and local links.")


if __name__ == "__main__":
    main()
