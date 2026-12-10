#!/usr/bin/env python3
"""Validate the interview tracker and render its Markdown views."""

import argparse
import json
import os
import re
import tempfile
from collections import Counter, defaultdict
from datetime import date, timedelta
from pathlib import Path
from urllib.parse import parse_qsl, quote, unquote, urlencode, urlsplit, urlunsplit


ROOT = Path(__file__).resolve().parents[1]
UNKNOWN = "未明确"
OUTPUTS = {}


def read_json(path):
    return json.loads((ROOT / path).read_text(encoding="utf-8"))


def read_jsonl(path):
    records = {}
    for number, line in enumerate((ROOT / path).read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip():
            continue
        try:
            row = json.loads(line)
            if row["id"] in records and row != records[row["id"]]:
                raise ValueError(f"重复 ID 的记录内容冲突 {row['id']}")
            records[row["id"]] = row
        except (ValueError, KeyError, TypeError) as error:
            raise ValueError(f"{path}:{number} {error}") from error
    return records


def canonical_url(url):
    parts = urlsplit(url)
    host = parts.netloc.lower()
    if host in {"nowcoder.com", "m.nowcoder.com", "api-cdn.nowcoder.com"}:
        host = "www.nowcoder.com"
    ignored = {"sourcessr", "weflow", "pagesource", "pcm", "gh_src"}
    query = [
        (key, value) for key, value in parse_qsl(parts.query, keep_blank_values=True)
        if not key.lower().startswith("utm_") and key.lower() not in ignored
    ]
    return urlunsplit((parts.scheme, host, parts.path.rstrip("/"), urlencode(sorted(query)), ""))


def require(condition, message):
    if not condition:
        raise ValueError(message)


def countable(interview):
    return (
        interview["unit"] == "single"
        and interview["dedup_status"] == "confirmed_unique"
    )


def validate(sources, interviews, questions, jobs, taxonomy):
    seen_urls, seen_post_ids, primary_interviews = {}, {}, {}
    canonical_questions = {}
    for key, source in sources.items():
        address = urlsplit(source["url"])
        require(address.scheme in {"http", "https"} and address.netloc, f"{key}: 来源网址无效")
        normalized = (canonical_url(source["url"]), source.get("comment_id"))
        require(normalized not in seen_urls, f"{key}: 原始网址与 {seen_urls.get(normalized)} 重复")
        seen_urls[normalized] = key
        if source.get("platform_post_id"):
            post_key = (source["platform"], source["platform_post_id"], source.get("comment_id"))
            require(post_key not in seen_post_ids, f"{key}: 平台记录标识已存在")
            seen_post_ids[post_key] = key
        if source.get("related_source_id"):
            require(source["related_source_id"] in sources and source["related_source_id"] != key,
                    f"{key}: 关联来源无效")
        if source.get("parent_source_id"):
            require(source["parent_source_id"] in sources and source["parent_source_id"] != key,
                    f"{key}: 评论缺少原帖")

    for key, row in interviews.items():
        require(row["grade"] in {"A", "B", "C"}, f"{key}: 面经来源等级无效")
        require(row["unit"] in {"single", "unallocated_collection"}, f"{key}: 面经单位无效")
        require(row["dedup_status"] in {"confirmed_unique", "pending"}, f"{key}: 去重状态无效")
        require(row["role_category"] in taxonomy["roles"], f"{key}: 岗位分类无效")
        require(row["recruitment_type"] in taxonomy["recruitment_types"], f"{key}: 招聘类型无效")
        require(isinstance(row["rounds"], list) and set(row["rounds"]) <= set(taxonomy["rounds"]), f"{key}: 轮次无效")
        require(row["source_ids"] and set(row["source_ids"]) <= sources.keys(), f"{key}: 缺少来源")
        require(isinstance(row.get("content_markdown", ""), str), f"{key}: 正文档案无效")
        for comment in row.get("comments", []):
            require(comment.get("kind") in {"author", "discussion"}
                    and comment.get("source_id") in row["source_ids"]
                    and isinstance(comment.get("content"), str) and comment["content"].strip(),
                    f"{key}: 评论类型、内容或来源无效")
        for match in row.get("job_matches", []):
            job = jobs.get(match.get("job_id"))
            require(job and job["company"] == row["company"] != UNKNOWN
                    and match.get("type") in {"matched", "reference"}
                    and isinstance(match.get("evidence"), str) and match["evidence"].strip(),
                    f"{key}: JD 关联或依据无效")
        if row["grade"] == "B":
            require(row.get("parent_source_id") in sources and row.get("comment_id"),
                    f"{key}: 评论缺少原帖或评论标识")
        for field in ("interview_date", "published_at", "collected_at"):
            if row[field]:
                require(date.fromisoformat(row[field]) <= date.fromisoformat(row["collected_at"]),
                        f"{key}: {field} 晚于采集日")
        if countable(row):
            primary = (row["source_ids"][0], row.get("comment_id"), row.get("segment_id"))
            require(primary not in primary_interviews, f"{key}: 同一来源场次已计入")
            primary_interviews[primary] = key

    for key, row in questions.items():
        interview = interviews.get(row["interview_id"])
        require(interview and row["source_id"] in interview["source_ids"], f"{key}: 题目与面经来源不匹配")
        require(row["round"] in interview["rounds"], f"{key}: 题目轮次不在面经记录中")
        require(row["tags"] and set(row["tags"]) <= taxonomy["topics"].keys(), f"{key}: 题目分类无效")
        require(row["kind"] in {"technical", "project", "coding", "system-design", "behavioral"},
                f"{key}: 题型无效")
        canonical = canonical_questions.setdefault(row["question_id"], row["question"])
        require(row["question"] == canonical, f"{key}: 同一题目 ID 存在不同标准题名")
        if row["follow_up_to"]:
            parent = questions.get(row["follow_up_to"])
            require(parent and parent["interview_id"] == row["interview_id"] and parent["id"] < key,
                    f"{key}: 追问父题无效")

    job_sources = set()
    for key, row in jobs.items():
        require(row["grade"] == "D" and row["source_id"] in sources, f"{key}: JD 缺少有效来源")
        require(isinstance(row.get("description_markdown", ""), str), f"{key}: JD 正文档案无效")
        require(row["source_id"] not in job_sources, f"{key}: 相同职位来源已录入")
        job_sources.add(row["source_id"])
        require(row["role_category"] in taxonomy["roles"], f"{key}: 岗位分类无效")
        require(row["recruitment_type"] in taxonomy["recruitment_types"], f"{key}: 招聘类型无效")
        for field in ("posted_at", "application_opens", "application_closes", "last_checked"):
            if row[field]:
                date.fromisoformat(row[field])
        if row["application_opens"] and row["application_closes"]:
            require(row["application_opens"] <= row["application_closes"], f"{key}: 投递区间无效")


def write_view(path, lines):
    OUTPUTS[Path(path)] = "\n".join(lines).rstrip() + "\n"


def link(label, path, anchor=None):
    target = quote(str(path), safe="/.#-")
    return f"[{label}]({target}{'#' + anchor.lower() if anchor else ''})"


def external(label, url):
    return f"[{label}]({url})"


def source_links(ids, sources):
    return " · ".join(external(sources[key]["platform"], sources[key]["url"]) for key in ids)


def company_path(company):
    require(company not in {".", ".."} and "/" not in company, f"无效公司目录 {company}")
    return f"companies/{company if company != UNKNOWN else '未明确公司'}/README.md"


def listed(items, empty="暂无符合条件的记录。"):
    return [f"- {item}" for item in items] if items else [empty]


def source_breakdown(records, field):
    return "、".join(f"{key} {value}" for key, value in Counter(row[field] for row in records).most_common()) or "无"


def display_range(values):
    ordered = sorted(value for value in values if value)
    return f"{ordered[0]} 至 {ordered[-1]}" if ordered else UNKNOWN


def group_questions(matches):
    groups = defaultdict(list)
    for item in matches:
        groups[item["question_id"]].append(item)
    return groups


def question_frequency(matches, interviews):
    return len({item["interview_id"] for item in matches if countable(interviews[item["interview_id"]])})


def ranked(matches, interviews):
    groups = group_questions(matches)
    return sorted(groups.values(), key=lambda records: (-question_frequency(records, interviews), records[0]["question_id"]))


def question_link(records, target="question-bank/all-questions.md"):
    return link(records[0]["question"], target, records[0]["question_id"])


def history_key(row):
    return row.get("interview_date") or row.get("published_at") or row.get("posted_at") or ""


def render_questions(questions, interviews, sources, taxonomy):
    all_ranked = ranked(questions, interviews)
    lines = ["# 全部面试题", "", "问法逐条关联来源。频次按可定位、已去重的独立面经计算。合集里无法分配到单场的问题保留可检索，频次记为 0。"]
    for matches in all_ranked:
        first = matches[0]
        records = [interviews[item["interview_id"]] for item in matches]
        tags = sorted({tag for item in matches for tag in item["tags"]})
        topics = "、".join(link(taxonomy["topics"][tag], f"../topics/{taxonomy['topics'][tag]}.md") for tag in tags)
        lines += [
            "", f'<a id="{first["question_id"].lower()}"></a>', "",
            f"## {first['question']}", "",
            f"`{first['question_id']}` · 独立面经 {question_frequency(matches, interviews)} · 问法 {len(matches)}",
            "", f"技术标签　{topics}",
            f"已知面试日期范围　{display_range(row['interview_date'] for row in records)}",
            f"已知发帖日期范围　{display_range(row['published_at'] for row in records)}", "",
        ]
        for item, row in zip(matches, records):
            context = f"{row['company']} / {row['role']} / {row['recruitment_type']} / {item['round']}"
            origin = external("来源", sources[item["source_id"]]["url"])
            record = link(row["id"], "../" + company_path(row["company"]), row["id"])
            lines += [f'<a id="{item["id"].lower()}"></a>', "",
                      f"- {item['wording']}（{item['wording_type']}） · {context} · {record} · {origin}"]
            if item["follow_up_to"]:
                lines[-1] += f" · [追问自](#{item['follow_up_to'].lower()})"
    write_view("question-bank/all-questions.md", lines)

    recurring = [matches for matches in all_ranked if question_frequency(matches, interviews) >= 2]
    lines = ["# 高频考点", "", "仅呈现当前样本中至少出现在两条独立面经的考点。", ""]
    lines += listed([
        f"{question_link(matches, 'all-questions.md')} · {question_frequency(matches, interviews)} 条独立面经"
        for matches in recurring
    ])
    write_view("question-bank/high-frequency.md", lines)
    for kind, title in (("coding", "现场编程"), ("system-design", "系统设计"), ("behavioral", "行为面与职业规划")):
        items = [row for row in questions if row["kind"] == kind]
        write_view(f"question-bank/{kind}.md", [f"# {title}", ""] + listed([
            f"{question_link(matches, 'all-questions.md')} · {len(matches)} 条问法"
            for matches in ranked(items, interviews)
        ]))
    for topic, title in taxonomy["topics"].items():
        items = [row for row in questions if topic in row["tags"]]
        write_view(f"topics/{title}.md", [f"# {title}", "",
                   f"当前样本有 {len(group_questions(items))} 道标准题和 {len(items)} 条问法。", ""] + listed([
            f"{question_link(matches, '../question-bank/all-questions.md')} · {question_frequency(matches, interviews)} 条独立面经"
            for matches in ranked(items, interviews)
        ]))


def render_companies(interviews, questions, jobs, sources, taxonomy):
    rows_by_company, jobs_by_company, questions_by_interview = defaultdict(list), defaultdict(list), defaultdict(list)
    for row in interviews.values():
        rows_by_company[row["company"]].append(row)
    for row in jobs:
        if row["company"] != UNKNOWN:
            jobs_by_company[row["company"]].append(row)
    for row in questions:
        questions_by_interview[row["interview_id"]].append(row)
    companies = sorted(rows_by_company.keys() | jobs_by_company.keys())
    for company in companies:
        rows = sorted(rows_by_company[company], key=history_key, reverse=True)
        all_company_jobs = jobs_by_company[company]
        matches = [item for row in rows for item in questions_by_interview[row["id"]]]
        tags = sorted({tag for item in matches for tag in item["tags"]})
        lines = [f"# {company}面经", "", "## 相关岗位和技术方向", ""]
        roles = sorted({(row["role"], row["department"], row["role_category"]) for row in rows + all_company_jobs})
        lines += listed([f"{role} · {department} · {taxonomy['roles'][category]}" for role, department, category in roles])
        if tags:
            lines += ["", "、".join(link(taxonomy["topics"][tag], f"../../topics/{taxonomy['topics'][tag]}.md") for tag in tags)]
        if all_company_jobs:
            lines += [""] + listed([link(row["role"], "../../job-market/job-descriptions.md", row["id"]) for row in all_company_jobs])
        lines += ["", "## 招聘类型与时间线", ""]
        for group in ("校招", "社招", "实习", UNKNOWN):
            group_rows = [row for row in rows if taxonomy["recruitment_groups"][row["recruitment_type"]] == group]
            lines += [f"### {group}", ""] + listed([
                f"{history_key(row) or UNKNOWN} · [{row['title']}](#{row['id'].lower()}) · {row['recruitment_type']} · {'、'.join(row['rounds'])}"
                for row in group_rows
            ]) + [""]
        lines += ["## 高频题、编程题和系统设计题", ""]
        highlights = [items for items in ranked(matches, interviews) if question_frequency(items, interviews) > 1]
        lines += listed([f"{question_link(items, '../../question-bank/all-questions.md')} · {question_frequency(items, interviews)} 次"
                         for items in highlights], "当前公司样本尚无重复出现的标准题。")
        for kind, title in (("coding", "现场编程"), ("system-design", "系统设计")):
            lines += ["", f"### {title}", ""] + listed([
                question_link(items, "../../question-bank/all-questions.md")
                for items in ranked([item for item in matches if item["kind"] == kind], interviews)
            ])
        latest = max((row["collected_at"] for row in rows), default=None)
        lines += ["", "## 最新收录", ""] + listed([
            f"{latest} · [{row['title']}](#{row['id'].lower()})" for row in rows if row["collected_at"] == latest
        ])
        lines += ["", "## 面试记录与来源"]
        for row in rows:
            lines += ["", f'<a id="{row["id"].lower()}"></a>', "", f"### {row['title']}", "",
                      f"`{row['id']}` · {row['grade']} 类 · {row['recruitment_type']} · {row['completeness']}", "",
                      f"- 面试日期 {row['interview_date'] or UNKNOWN}，发帖日期 {row['published_at'] or UNKNOWN}，采集日期 {row['collected_at']}。",
                      f"- 面试地点 {row['location']}，形式 {row['format']}，时长 {row['duration']}，结果 {row['outcome']}。",
                      f"- 候选人公开背景 {row['candidate_background']}。",
                      f"- 评论区 {row['comment_notes']}",
                      f"- 来源 {source_links(row['source_ids'], sources)}"]
            for note_field in ("source_date_label", "scope_note"):
                if row.get(note_field):
                    lines.append(f"- {row[note_field]}")
            lines += [f"- 作者补充 {note}" for note in row["author_updates"]]
            lines += [f"- 项目追问 {note}" for note in row["project_followups"]]
            if not countable(row):
                lines.append("- 此条暂不计独立场次。")
            for round_name in row["rounds"]:
                lines += ["", f"#### {round_name}", ""] + listed([
                    link(item["wording"], "../../question-bank/all-questions.md", item["id"])
                    for item in questions_by_interview[row["id"]] if item["round"] == round_name
                ])
        write_view(company_path(company), lines)
    return companies


def render_jobs(jobs, sources, taxonomy, watchlist):
    companies = sorted({row["company"] for row in jobs})
    lines = ["# 招聘企业", "", "## 已收录 JD", ""]
    for company in companies:
        company_jobs = [row for row in jobs if row["company"] == company]
        label = link(company, "../" + company_path(company)) if company != UNKNOWN else company
        lines.append(f"- {label} · {len(company_jobs)} 条岗位 · {'、'.join(sorted({row['department'] for row in company_jobs}))}")
    lines += ["", "## 持续追踪", ""]
    lines += [f"- {name} · {'、'.join(items)}" for name, items in watchlist["watch_groups"].items()]
    write_view("job-market/companies.md", lines)

    lines = ["# 岗位索引"]
    for role, label in taxonomy["roles"].items():
        lines += ["", f"## {label}", ""] + listed([
            f"{row['company']} · {link(row['role'], 'job-descriptions.md', row['id'])} · {row['recruitment_type']} · {row['status']}"
            for row in jobs if row["role_category"] == role
        ])
    write_view("job-market/positions.md", lines)
    lines = ["# 岗位描述", "", "岗位投递状态以来源页面所示为准，核验日期记录于每个岗位。"]
    for row in jobs:
        source = sources[row["source_id"]]
        window = f"{row['application_opens'] or UNKNOWN} 至 {row['application_closes'] or UNKNOWN}"
        lines += ["", f'<a id="{row["id"].lower()}"></a>', "", f"## {row['company']} · {row['role']}", "",
                  f"`{row['id']}` · D 类 · {row['department']} · {row['recruitment_type']} · {row['location']}", "",
                  row["summary"], "",
                  f"- 技术要求　{'、'.join(row['technologies'])}",
                  f"- 发布 {row['posted_at'] or UNKNOWN}，投递 {window}，核验 {row['last_checked']}。",
                  f"- {row['status']} · {source['access']} · {external('职位来源', source['url'])}"]
        if row.get("official_url"):
            lines.append(f"- {external('官方页面', row['official_url'])}")
        for note in (source.get("notes"), source.get("restriction"), row.get("observation")):
            if note:
                lines.append(f"- {note}")
    write_view("job-market/job-descriptions.md", lines)
    lines = ["# 从 JD 发现的岗位与搜索词", ""]
    for row in sorted(jobs, key=lambda item: item["collected_at"], reverse=True):
        lines.append(
            f"- {row['company']} · {link(row['role'], 'job-descriptions.md', row['id'])} · "
            f"{row['department']} · {'、'.join(row['technologies'])}"
        )
    write_view("job-market/emerging-roles.md", lines)


def within(value, begin, end):
    return value is not None and begin <= value <= end


def sample_text(matches, interviews):
    rows = list(interviews)
    count = sum(countable(row) for row in rows)
    return f"{len(rows)} 条记录，{count} 条独立面经，{len(group_questions(matches))} 道标准题，{len(matches)} 条问法"


def report_paths(day):
    week = day.isocalendar()
    return (
        f"reports/daily/{day}.md",
        f"reports/weekly/{week.year}-W{week.week:02}.md",
        f"reports/monthly/{day:%Y-%m}.md",
    )


def restrict_questions(questions, rows):
    ids = {row["id"] for row in rows}
    return [item for item in questions if item["interview_id"] in ids]


def stats_list(matches, interviews, maximum=10, repeated=False):
    values = ranked(matches, interviews)
    return listed([
        f"{question_link(items, '../../question-bank/all-questions.md')} · "
        f"{question_frequency(items, interviews)} 条独立面经"
        for items in values[:maximum] if question_frequency(items, interviews) >= (2 if repeated else 1)
    ], "当前窗口没有符合条件的考点。")


def render_reports(run, search, interviews, questions, jobs, sources, taxonomy):
    day = date.fromisoformat(run["date"])
    daily, weekly, monthly = report_paths(day)
    today_rows = [row for row in interviews.values() if row["collected_at"] == run["date"]]
    # Older interviews can acquire additional attributable wording after a source recheck.
    question_dates = {
        row["id"]: row.get("collected_at", interviews[row["interview_id"]]["collected_at"])
        for row in questions
    }
    today_items = [row for row in questions if question_dates[row["id"]] == run["date"]]
    prior_questions = {row["question_id"] for row in questions if question_dates[row["id"]] < run["date"]}
    new_questions = {row["question_id"] for row in today_items} - prior_questions
    today_jobs = [row for row in jobs if row["collected_at"] == run["date"]]
    today_sources = [source for source in sources.values() if source["collected_at"] == run["date"]]
    duplicate_count = sum(
        row.get("relation") == "duplicate" and row.get("relation_confirmed_at", row["collected_at"]) == run["date"]
        for row in sources.values()
    )
    pending_count = sum(row.get("relation") == "possible_duplicate" for row in today_sources)
    begin, end = run["search_window"]
    known_new = [row for row in today_rows if countable(row) and within(row["published_at"], begin, end)]
    recent_interviews = [row for row in today_rows if countable(row) and within(row["interview_date"], begin, end)]
    lines = ["# 每日采集报告", "", f"{day} · {run['timezone']}", "",
             f"- 当日累计入库 {len(today_rows)} 条记录，其中独立面经 {sum(map(countable, today_rows))} 条。",
             f"- 题库新增 {len(new_questions)} 道标准题、{len(today_items)} 条问法。",
             f"- 入库记录的证据等级 {source_breakdown(today_rows, 'grade')}，新增评论区独立面经 {sum(countable(row) and row['grade'] == 'B' for row in today_rows)} 条。",
             f"- 新增 JD {len(today_jobs)} 条，登记来源 {len(today_sources)} 条。",
             f"- {begin} 至 {end} 内，按实际面试日期计新增独立面经 {len(recent_interviews)} 条，按已知原帖发帖日期计 {len(known_new)} 条。",
             f"- 归并转载或同场镜像 {duplicate_count} 个，另有待核验重复来源 {pending_count} 个。",
             "", "## 复核后的主要发现", ""]
    for finding in run["highlights"]:
        if key := finding.get("interview_id"):
            row = interviews[key]
            target = "../../" + company_path(row["company"])
        else:
            key, target = finding["job_id"], "../../job-market/job-descriptions.md"
        lines.append(f"- {finding['text']} {link(key, target, key)}")
    lines += ["", "## 搜索与访问", ""]
    for row in search:
        if row["run_id"] != run["id"]:
            continue
        lines.append(f"- {row['scope']} · {'、'.join(row['platforms'])}。{row['result']}")
    lines += ["", f"完整查询见 {link('搜索历史', '../../logs/search-history.jsonl')}。"
              f"逐来源状态见 {link('访问限制', '../../logs/inaccessible-sources.md')}。",
              "", "## 更新范围", "",
              f"- JSONL 事实表及运行记录、公司面经、{len(taxonomy['topics'])} 个技术专题、各类题库、职位情报、总览及本周和本月报告。",
              "", "## 待继续采集", ""] + listed(run["next"])
    write_view(daily, lines)

    week_start = (day - timedelta(days=day.weekday())).isoformat()
    week_rows = [row for row in interviews.values() if within(row["collected_at"], week_start, day.isoformat())]
    week_items = restrict_questions(questions, week_rows)
    week_jobs = [row for row in jobs if within(row["collected_at"], week_start, day.isoformat())]
    week_companies = sorted({row["company"] for row in week_rows if row["company"] != UNKNOWN})
    lines = ["# 每周采集分析", "",
             f"{week_start} 至 {day}（截至本次采集）入库 {sample_text(week_items, week_rows)}，JD {len(week_jobs)} 条。",
             "", f"采集涉及公司　{'、'.join(week_companies) or '无'}",
             "", "## 本周入库考点", ""] + stats_list(week_items, interviews, repeated=True)
    lines += ["", "## 面试方向与招聘类型", "", f"独立样本分布　{source_breakdown([row for row in week_rows if countable(row)], 'recruitment_type')}", ""]
    lines += listed(run.get("analysis", [])[:2], "")
    lines += ["", "## 岗位技术要求", ""] + listed([
        f"{row['company']} · {link(row['role'], '../../job-market/job-descriptions.md', row['id'])} · {'、'.join(row['technologies'])}"
        for row in week_jobs
    ])
    lines += ["", "## 下周追踪", ""] + listed(run["next"])
    write_view(weekly, lines)

    month = day.strftime("%Y-%m")
    month_rows = [row for row in interviews.values() if row["collected_at"].startswith(month) and row["collected_at"] <= day.isoformat()]
    month_items = restrict_questions(questions, month_rows)
    month_jobs = [row for row in jobs if row["collected_at"].startswith(month) and row["collected_at"] <= day.isoformat()]
    dated = [row for row in interviews.values() if countable(row) and row["interview_date"] and row["collected_at"] <= day.isoformat()]
    month_starts = [day.replace(day=1)]
    for _ in range(2):
        month_starts.append((month_starts[-1] - timedelta(days=1)).replace(day=1))
    months = [item.strftime("%Y-%m") for item in reversed(month_starts)]
    period_rows = {key: [row for row in dated if row["interview_date"].startswith(key)] for key in months}
    lines = ["# 月度覆盖与趋势", "",
             f"{month} 截至 {day} 入库 {sample_text(month_items, month_rows)}，JD {len(month_jobs)} 条。",
             "", *run.get("analysis", [])[2:], "", "## 近三个月已知面试日期", "",
             f"可定位且日期已知的独立面经累计 {len(dated)} 条。下表按实际面试月统计，当前月为月内数据。技术标签可重叠。",
             "", "| 月份 | 独立面经 | 涉及公司 | 已知技术标签 |", "| --- | ---: | --- | --- |"]
    for month_key, rows in period_rows.items():
        matches = restrict_questions(questions, rows)
        labels = Counter(tag for item in matches for tag in item["tags"])
        label_text = "、".join(f"{taxonomy['topics'][tag]} {n}" for tag, n in labels.most_common(6))
        names = "、".join(sorted({row["company"] for row in rows})) or "无"
        lines.append(f"| {month_key} | {len(rows)} | {names} | {label_text or '无'} |")
    if any(len(rows) < 3 for rows in period_rows.values()):
        lines += ["", "目前各月份的同公司样本稀疏，暂无法判断面试内容、技能需求或命名趋势。"]
    lines += ["", "## 本月观察到的 JD 命名", ""] + listed([
        f"{row['company']} · {link(row['role'], '../../job-market/job-descriptions.md', row['id'])} · {taxonomy['roles'][row['role_category']]}"
        for row in month_jobs
    ])
    write_view(monthly, lines)


def render_logs(run, runs, search, sources, interviews, jobs, questions):
    limited = [row for row in sources.values() if row.get("restriction")]
    write_view("logs/inaccessible-sources.md", ["# 来源访问限制", ""] + listed([
        f"{row.get('last_checked', row['collected_at'])} · {row['platform']} · {row['restriction']} {external(row['title'], row['url'])}"
        for row in limited
    ]))
    lines = ["# 采集日志", ""]
    for entry in sorted(runs.values(), key=lambda item: item["date"], reverse=True):
        on_date = [row for row in interviews.values() if row["collected_at"] == entry["date"]]
        path = report_paths(date.fromisoformat(entry["date"]))[0]
        lines.append(f"- {link(entry['date'], '../' + path)} · {sample_text(restrict_questions(questions, on_date), on_date)}。")
    write_view("logs/collection-log.md", lines)
    platforms = defaultdict(Counter)
    for row in sources.values():
        platforms[row["platform"]][row["access"]] += 1
    searched = defaultdict(list)
    for row in search:
        for platform in row["platforms"]:
            searched[platform].append(row["id"])
    coverage = {
        "as_of": run["date"],
        "search_window": run["search_window"],
        "priority_window": run["priority_window"],
        "backfill_window": run["backfill_window"],
        "platforms": {
            key: {"observed_sources_by_access": dict(platforms[key]), "search_ids": searched[key]}
            for key in sorted(searched.keys() | platforms.keys())
        },
        "companies": {
            company: {
                "interviews": [row["id"] for row in interviews.values() if row["company"] == company],
                "jobs": [row["id"] for row in jobs.values() if row["company"] == company],
                "role_names": sorted({row["role"] for row in list(interviews.values()) + list(jobs.values()) if row["company"] == company}),
            }
            for company in sorted({row["company"] for row in list(interviews.values()) + list(jobs.values())})
        },
        "interview_dates_observed": sorted({row["interview_date"] for row in interviews.values() if row["interview_date"]}),
        "publication_dates_observed": sorted({row["published_at"] for row in interviews.values() if row["published_at"]}),
        "access_limits": [row["id"] for row in limited],
    }
    OUTPUTS[Path("logs/source-coverage.json")] = json.dumps(coverage, ensure_ascii=False, indent=2) + "\n"


def render_dashboard(run, runs, interviews, questions, jobs, companies, sources, taxonomy):
    day = date.fromisoformat(run["date"])
    sample = [row for row in interviews.values() if countable(row)]
    documented_companies = {row["company"] for row in sample if row["company"] != UNKNOWN}
    groups = Counter(taxonomy["recruitment_groups"][row["recruitment_type"]] for row in sample)
    grade_count = source_breakdown(sample, "grade")
    recent = [row for row in sample if within(row["collected_at"], str(day - timedelta(days=6)), str(day))]
    recent_publications = [row for row in sample if within(row["published_at"], str(day - timedelta(days=6)), str(day))]
    recent_interviews = [row for row in sample if within(row["interview_date"], str(day - timedelta(days=6)), str(day))]
    all_ranked = ranked(questions, interviews)
    lines = ["# AI Infra 面试情报总览", "", f"最后更新 {day} · {run['timezone']}", "",
             f"- 已有面经的明确公司 {len(documented_companies)} 家。{sample_text(questions, interviews.values())}。",
             f"- 独立面经证据等级 {grade_count}。校招 {groups['校招']}、社招 {groups['社招']}、实习 {groups['实习']}、未明确 {groups[UNKNOWN]}。",
             f"- 岗位 JD {len(jobs)} 条，来源 {len(sources)} 条。岗位详见 {link('职位索引', 'job-market/positions.md')}。",
             "", "## 高频考点 TOP 30", "",
             "达到两条独立面经的考点才上榜。频次随样本更新。", ""]
    lines += listed([
        f"{question_link(items)} · {question_frequency(items, interviews)} 条独立面经"
        for items in all_ranked[:30] if question_frequency(items, interviews) >= 2
    ])
    lines += ["", "## 最近 7 天收录的独立面经", "",
              f"采集日落在窗口内 {len(recent)} 条。全库按已知日期计算，窗内实际面试 {len(recent_interviews)} 条，原帖发帖 {len(recent_publications)} 条。", ""]
    lines += listed([
        f"{row['collected_at']} · {link(row['title'], company_path(row['company']), row['id'])} · "
        f"{row['grade']} 类 · 面试 {row['interview_date'] or UNKNOWN} · 发帖 {row['published_at'] or UNKNOWN}"
        for row in sorted(recent, key=history_key, reverse=True)
    ])
    lines += ["", "## 最近 30 天首次收录的技术考点", ""]
    new_topics = [items for items in all_ranked if within(
        min(interviews[item["interview_id"]]["collected_at"] for item in items), str(day - timedelta(days=29)), str(day)
    )]
    lines += [f"当前共 {len(new_topics)} 道。按独立样本出现频次排序，以下展示前 15 道。", ""]
    lines += listed([question_link(items) for items in new_topics[:15]])
    lines += ["", "## 公司和技术专题", "",
              "、".join(link(company, company_path(company)) for company in companies), "",
              "| 技术方向 | 标准题 | 问法 |", "| --- | ---: | ---: |"]
    for topic, label in taxonomy["topics"].items():
        matches = [row for row in questions if topic in row["tags"]]
        lines.append(f"| {link(label, f'topics/{label}.md')} | {len(group_questions(matches))} | {len(matches)} |")
    lines += ["", "多标签题可在多行出现。", "", "## 报告", ""]
    entries = {"每日": set(), "每周": set(), "每月": set()}
    for entry in sorted(runs.values(), key=lambda item: item["date"], reverse=True):
        for kind, path in zip(entries, report_paths(date.fromisoformat(entry["date"]))):
            if path not in entries[kind]:
                entries[kind].add(path)
    for kind, paths in entries.items():
        lines.append(f"- {kind} · " + "、".join(link(Path(path).stem, path) for path in sorted(paths, reverse=True)))
    lines += ["", "## 覆盖和访问", "",
              f"- 已知发帖日期范围 {display_range(row['published_at'] for row in interviews.values())}。",
              f"- 已知面试日期范围 {display_range(row['interview_date'] for row in interviews.values())}。",
              f"- {link('来源覆盖', 'logs/source-coverage.json')} · {link('访问限制', 'logs/inaccessible-sources.md')} · {link('待补范围', 'TODO.md')}"]
    write_view("dashboard.md", lines)


def check_links():
    for current, content in OUTPUTS.items():
        if current.suffix != ".md":
            continue
        for href in re.findall(r"\]\(([^)]+)\)", content):
            url = urlsplit(href)
            if url.scheme:
                continue
            target = current
            if url.path:
                target = Path(os.path.normpath(current.parent / unquote(url.path)))
            require(target in OUTPUTS or (ROOT / target).is_file(), f"{current}: 链接缺失 {href}")
            if url.fragment and target in OUTPUTS:
                require(f'id="{unquote(url.fragment)}"' in OUTPUTS[target], f"{current}: 锚点缺失 {href}")


def update_file(path, content):
    destination = ROOT / path
    destination.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(
        mode="w", encoding="utf-8", dir=destination.parent, delete=False,
    ) as staged:
        staged_path = Path(staged.name)
        staged.write(content)
    try:
        staged_path.chmod(0o644)
        staged_path.replace(destination)
    finally:
        staged_path.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="校验现有数据和所有当前生成文件")
    args = parser.parse_args()
    sources = read_jsonl("data/sources.jsonl")
    interviews = read_jsonl("data/interviews.jsonl")
    question_records = read_jsonl("data/questions.jsonl")
    job_records = read_jsonl("data/jobs.jsonl")
    taxonomy = read_json("config/taxonomy.json")
    watchlist = read_json("config/company-list.json")
    search_config = read_json("config/search-keywords.json")
    state = read_json("TASK_STATE.json")
    runs = read_jsonl("logs/runs.jsonl")
    search = list(read_jsonl("logs/search-history.jsonl").values())
    run = runs[state["latest_run_id"]]
    require(run["date"] == state["last_run_date"], "状态文件与运行记录日期不一致")
    require(all(row["run_id"] in runs for row in search), "搜索历史缺少对应运行记录")
    for row in search_config.get("discovered_technologies", []):
        require(row.get("job_id") in job_records or row.get("interview_id") in interviews, "扩展搜索词没有可追溯记录")
    validate(sources, interviews, question_records, job_records, taxonomy)

    questions, jobs = list(question_records.values()), list(job_records.values())
    render_questions(questions, interviews, sources, taxonomy)
    companies = render_companies(interviews, questions, jobs, sources, taxonomy)
    render_jobs(jobs, sources, taxonomy, watchlist)
    render_reports(run, search, interviews, questions, jobs, sources, taxonomy)
    render_logs(run, runs, search, sources, interviews, job_records, questions)
    render_dashboard(run, runs, interviews, questions, jobs, companies, sources, taxonomy)
    check_links()

    changed = {
        path: content for path, content in OUTPUTS.items()
        if not (ROOT / path).is_file() or (ROOT / path).read_text(encoding="utf-8") != content
    }
    if args.check:
        require(not changed, "需要重新生成 " + "、".join(map(str, changed)))
    else:
        for path, content in changed.items():
            update_file(path, content)
    print(f"{sample_text(questions, interviews.values())}，{len(jobs)} 条 JD，{len(sources)} 个来源。校验 {len(OUTPUTS)} 个生成文件，更新 {len(changed)} 个。")


if __name__ == "__main__":
    main()
