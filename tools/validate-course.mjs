#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd());
const requiredDirs = ["docs", "labs", "quizzes", "checklists", "sources"];
const requiredChapterHeadings = [
  "## 学习目标",
  "## 官方文档解剖",
  "## 中文深度拆解",
  "## 适用场景",
  "## 常见误区",
  "## 本机 Lab",
  "## 验收清单",
  "## 自测题",
];
const requiredLabHeadings = [
  "## 目标",
  "## 风险等级",
  "## 是否修改文件",
  "## 操作步骤",
  "## 验收标准",
  "## 回滚或清理",
];
const errors = [];

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

function fail(message) {
  errors.push(message);
}

for (const dir of requiredDirs) {
  if (!exists(dir)) fail(`missing directory: ${dir}`);
}

for (const file of ["README.md", "LICENSE", "sources/codex-manual-source-map.md"]) {
  if (!exists(file)) fail(`missing required file: ${file}`);
}

const sourceMap = read("sources/codex-manual-source-map.md");
const sourceIds = new Set([...sourceMap.matchAll(/\|\s*(\[S\d+\])\s*\|/g)].map((match) => match[1]));
if (sourceIds.size < 10) fail("source map should define at least 10 source IDs");

const chapterFiles = Array.from({ length: 10 }, (_, index) => {
  const n = String(index + 1).padStart(2, "0");
  return fs.readdirSync(path.join(root, "docs")).find((name) => name.startsWith(`${n}-`) && name.endsWith(".md"));
});

chapterFiles.forEach((file, index) => {
  if (!file) {
    fail(`missing chapter ${String(index + 1).padStart(2, "0")}`);
    return;
  }
  const rel = `docs/${file}`;
  const text = read(rel);
  for (const heading of requiredChapterHeadings) {
    if (!text.includes(heading)) fail(`${rel} missing heading: ${heading}`);
  }
  const ids = [...text.matchAll(/\[S\d+\]/g)].map((match) => match[0]);
  if (ids.length < 6) fail(`${rel} should contain at least 6 source markers`);
  for (const id of ids) {
    if (!sourceIds.has(id)) fail(`${rel} references undefined source id: ${id}`);
  }
});

for (let index = 1; index <= 10; index++) {
  const n = String(index).padStart(2, "0");
  const lab = `labs/lab-${n}.md`;
  const quiz = `quizzes/quiz-${n}.md`;
  if (!exists(lab)) {
    fail(`missing lab: ${lab}`);
  } else {
    const text = read(lab);
    for (const heading of requiredLabHeadings) {
      if (!text.includes(heading)) fail(`${lab} missing heading: ${heading}`);
    }
  }
  if (!exists(quiz)) {
    fail(`missing quiz: ${quiz}`);
  } else {
    const text = read(quiz);
    if (!text.includes("## 题目") || !text.includes("## 参考答案")) {
      fail(`${quiz} must contain questions and answer key`);
    }
  }
}

const markdownFiles = [];
function collectMarkdown(dir) {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const rel = path.join(dir, entry.name).replaceAll("\\", "/");
    if (entry.isDirectory()) collectMarkdown(rel);
    if (entry.isFile() && entry.name.endsWith(".md")) markdownFiles.push(rel);
  }
}
for (const dir of ["docs", "labs", "quizzes", "checklists", "sources"]) collectMarkdown(dir);
markdownFiles.push("README.md");

const linkPattern = /\[[^\]]+\]\(([^)]+)\)/g;
for (const file of markdownFiles) {
  const text = read(file);
  for (const match of text.matchAll(linkPattern)) {
    const target = match[1];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const withoutAnchor = target.split("#")[0];
    if (!withoutAnchor) continue;
    const resolved = path.resolve(path.dirname(path.join(root, file)), withoutAnchor);
    if (!fs.existsSync(resolved)) fail(`${file} has broken link: ${target}`);
  }
  for (const line of text.split(/\r?\n/)) {
    if (line.startsWith(">") && line.split(/\s+/).filter(Boolean).length > 28) {
      fail(`${file} has a long blockquote; keep official quotes short`);
    }
  }
}

if (errors.length) {
  console.error("Course validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Course validation passed: ${chapterFiles.length} chapters, ${markdownFiles.length} markdown files.`);
