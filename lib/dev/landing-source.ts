// Development-only helpers behind the landing page editor (see
// components/landing/LandingEditor.tsx). They map text and elements seen in the
// browser back to the TSX that produced them, using the TypeScript parser
// rather than string search, and refuse any change that would not parse.

import fs from "fs";
import path from "path";
import ts from "typescript";

const ROOT = process.cwd();

/** The only files the editor may touch. */
export function landingFiles(): string[] {
  const dir = path.join(ROOT, "components/landing");
  const components = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".tsx") && f !== "LandingEditor.tsx")
    .map((f) => path.join("components/landing", f));
  return ["app/page.tsx", ...components];
}

const ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“",
  mdash: "—", ndash: "–", hellip: "…", middot: "·",
};

function decodeEntities(s: string) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, name: string) => {
    if (name[0] === "#") {
      const code = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return String.fromCodePoint(code);
    }
    return ENTITIES[name.toLowerCase()] ?? m;
  });
}

export function normalize(s: string) {
  return s.replace(/\s+/g, " ").trim();
}

type Parsed = { file: string; text: string; sf: ts.SourceFile };

function parse(file: string, text?: string): Parsed {
  const src = text ?? fs.readFileSync(path.join(ROOT, file), "utf8");
  return { file, text: src, sf: ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX) };
}

function parses(file: string, text: string) {
  const { sf } = parse(file, text);
  return ((sf as any).parseDiagnostics ?? []).length === 0;
}

function walk(node: ts.Node, visit: (n: ts.Node) => void) {
  visit(node);
  node.forEachChild((c) => walk(c, visit));
}

// ── Text units ──────────────────────────────────────────────────────────────

type TextUnit = {
  file: string;
  start: number;
  end: number;
  value: string; // normalized, decoded
  kind: "jsx" | "string";
  quote?: string;
};

function textUnits(p: Parsed): TextUnit[] {
  const units: TextUnit[] = [];
  walk(p.sf, (n) => {
    if (n.kind === ts.SyntaxKind.JsxText) {
      const raw = p.text.slice(n.pos, n.end);
      const value = normalize(decodeEntities(raw));
      if (!value) return;
      const lead = raw.length - raw.trimStart().length;
      const trail = raw.length - raw.trimEnd().length;
      units.push({ file: p.file, start: n.pos + lead, end: n.end - trail, value, kind: "jsx" });
    } else if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
      if (ts.isImportDeclaration(n.parent) || ts.isExternalModuleReference(n.parent)) return;
      const value = normalize(n.text);
      if (!value) return;
      const start = n.getStart(p.sf);
      units.push({ file: p.file, start: start + 1, end: n.end - 1, value, kind: "string", quote: p.text[start] });
    }
  });
  return units;
}

function encode(unit: TextUnit, next: string) {
  const text = normalize(next);
  if (unit.kind === "jsx") {
    return text
      .replace(/&(?=[a-z#]+;)/gi, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/\{/g, "&#123;").replace(/\}/g, "&#125;")
      .replace(/'/g, "&apos;").replace(/"/g, "&quot;");
  }
  let out = text.replace(/\\/g, "\\\\");
  if (unit.quote === "`") out = out.replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  else out = out.split(unit.quote!).join("\\" + unit.quote);
  return out;
}

export type Result = { ok: true; file: string } | { ok: false; error: string };

type History = { file: string; before: string; after: string }[];
const g = globalThis as unknown as { __landingEditorHistory?: History };
const history: History = (g.__landingEditorHistory ??= []);

function write(file: string, before: string, after: string): Result {
  if (!parses(file, after)) {
    return { ok: false, error: "That change would break the page's code, so nothing was saved." };
  }
  history.push({ file, before, after });
  if (history.length > 50) history.shift();
  fs.writeFileSync(path.join(ROOT, file), after);
  return { ok: true, file };
}

export function editText(before: string, after: string, occurrence: number, domCount: number): Result {
  const want = normalize(before);
  if (normalize(after) === want) return { ok: false, error: "Nothing changed." };
  if (!normalize(after)) return { ok: false, error: "Text can't be empty. Select the element and delete it instead." };

  const parsed = landingFiles().map((f) => parse(f));
  const matches = parsed.flatMap((p) => textUnits(p).filter((u) => u.value === want));
  if (matches.length === 0) {
    return { ok: false, error: "Couldn't find that text in the source (it may be generated or split up)." };
  }
  // With duplicates, trust the on-page position only if the page shows the same number.
  const unit = matches.length === 1 ? matches[0] : domCount === matches.length ? matches[occurrence] : undefined;
  if (!unit) {
    return { ok: false, error: `That text appears ${matches.length} times in the source and I can't tell which one this is.` };
  }
  const p = parsed.find((x) => x.file === unit.file)!;
  const next = p.text.slice(0, unit.start) + encode(unit, after) + p.text.slice(unit.end);
  return write(unit.file, p.text, next);
}

// ── Deleting elements ───────────────────────────────────────────────────────

export type ElementRef = { tag: string; className: string; text: string; occurrence: number; count: number };

function stringsIn(node: ts.Node) {
  const out: string[] = [];
  walk(node, (n) => {
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
      const v = normalize(n.text);
      if (v) out.push(v);
    }
  });
  return out;
}

function jsxTextIn(node: ts.Node, p: Parsed) {
  const out: string[] = [];
  walk(node, (n) => {
    if (n.kind === ts.SyntaxKind.JsxText) {
      const v = normalize(decodeEntities(p.text.slice(n.pos, n.end)));
      if (v) out.push(v);
    }
  });
  return out;
}

function staticClassName(el: ts.JsxElement | ts.JsxSelfClosingElement) {
  const opening = ts.isJsxElement(el) ? el.openingElement : el;
  for (const prop of opening.attributes.properties) {
    if (ts.isJsxAttribute(prop) && prop.name.getText() === "className" && prop.initializer) {
      const init = prop.initializer;
      if (ts.isStringLiteral(init)) return normalize(init.text);
      if (ts.isJsxExpression(init) && init.expression && (ts.isStringLiteral(init.expression) || ts.isNoSubstitutionTemplateLiteral(init.expression))) {
        return normalize(init.expression.text);
      }
      return null; // dynamic
    }
  }
  return "";
}

function tagName(el: ts.JsxElement | ts.JsxSelfClosingElement) {
  return (ts.isJsxElement(el) ? el.openingElement : el).tagName.getText();
}

function insideMap(node: ts.Node) {
  for (let n: ts.Node | undefined = node.parent; n; n = n.parent) {
    if ((ts.isArrowFunction(n) || ts.isFunctionExpression(n)) && ts.isCallExpression(n.parent)) {
      const callee = n.parent.expression;
      if (ts.isPropertyAccessExpression(callee) && callee.name.text === "map") return true;
    }
  }
  return false;
}

/** Widens [start, end) to whole lines when nothing else shares them. */
function wholeLines(text: string, start: number, end: number): [number, number] {
  const lineStart = text.lastIndexOf("\n", start - 1) + 1;
  const lineEnd = text.indexOf("\n", end);
  const before = text.slice(lineStart, start);
  const after = text.slice(end, lineEnd === -1 ? text.length : lineEnd);
  if (before.trim() === "" && after.trim() === "") {
    return [lineStart, lineEnd === -1 ? text.length : lineEnd + 1];
  }
  return [start, end];
}

export function deleteElement(ref: ElementRef): Result {
  const domText = normalize(ref.text);
  const domClass = normalize(ref.className);
  const parsed = landingFiles().map((f) => parse(f));

  // 1. A whole item of a data array (an INDEX row, a sample post, a list line).
  if (domText) {
    const items: { p: Parsed; node: ts.Expression; arr: ts.ArrayLiteralExpression }[] = [];
    for (const p of parsed) {
      walk(p.sf, (n) => {
        if (!ts.isArrayLiteralExpression(n)) return;
        for (const el of n.elements) {
          const strs = stringsIn(el);
          if (!strs.length) continue;
          const covered = strs.reduce((a, s) => a + s.length, 0);
          if (strs.every((s) => domText.includes(s)) && covered >= domText.length * 0.6) {
            items.push({ p, node: el, arr: n });
          }
        }
      });
    }
    if (items.length === 1) {
      const { p, node, arr } = items[0];
      const idx = arr.elements.indexOf(node);
      let start = node.getFullStart();
      let end = node.end;
      // Take the comma after it (or before it, for the last element).
      if (idx < arr.elements.length - 1) end = arr.elements[idx + 1].getFullStart();
      else if (idx > 0) start = arr.elements[idx - 1].end;
      const commaAfter = p.text.slice(end).match(/^\s*,/);
      if (idx === arr.elements.length - 1 && commaAfter && idx === 0) end += commaAfter[0].length;
      const next = p.text.slice(0, start) + p.text.slice(end);
      return write(p.file, p.text, next);
    }
  }

  // 2. A JSX element, matched on its tag or className and the text it holds.
  type Cand = { p: Parsed; el: ts.JsxElement | ts.JsxSelfClosingElement; exact: boolean };
  const cands: Cand[] = [];
  for (const p of parsed) {
    walk(p.sf, (n) => {
      if (!ts.isJsxElement(n) && !ts.isJsxSelfClosingElement(n)) return;
      const cls = staticClassName(n);
      if (cls === null) return;
      const sameClass = domClass ? cls === domClass : cls === "" && tagName(n) === ref.tag;
      if (!sameClass) return;
      const own = jsxTextIn(n, p);
      if (!own.every((t) => domText.includes(t))) return;
      cands.push({ p, el: n, exact: normalize(own.join(" ")) === domText });
    });
  }
  const exact = cands.filter((c) => c.exact);
  const pool = exact.length ? exact : cands;
  if (pool.length === 0) {
    return { ok: false, error: "Couldn't find that element in the source. Try selecting its parent." };
  }
  const pick = pool.length === 1 ? pool[0] : ref.count === pool.length ? pool[ref.occurrence] : undefined;
  if (!pick) {
    return { ok: false, error: "Several elements look like this one and I can't tell which. Try selecting its parent." };
  }
  const { p, el } = pick;
  if (insideMap(el)) {
    return { ok: false, error: "This is part of a repeated item, so deleting it would remove it from every item. Select the whole item (Parent ↑) to delete just that one." };
  }
  if (!ts.isJsxElement(el.parent) && !ts.isJsxFragment(el.parent)) {
    return { ok: false, error: "This element can't be removed on its own. Try selecting its parent." };
  }
  const [start, end] = wholeLines(p.text, el.getStart(p.sf), el.end);
  return write(p.file, p.text, p.text.slice(0, start) + p.text.slice(end));
}

export function undo(): Result {
  const last = history.pop();
  if (!last) return { ok: false, error: "Nothing to undo." };
  // Never clobber changes made outside the editor since this save.
  const current = fs.readFileSync(path.join(ROOT, last.file), "utf8");
  if (current !== last.after) {
    history.length = 0;
    return { ok: false, error: `${last.file} was changed outside the editor since then, so undo is off. Use git to roll back.` };
  }
  fs.writeFileSync(path.join(ROOT, last.file), last.before);
  return { ok: true, file: last.file };
}
