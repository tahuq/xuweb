// Param quote checks for media types (typescript, single file, no dependencies)
import { readFileSync } from "node:fs";

export interface Finding {
  line: number;
  type: string;
  message: string;
}

/** Split on semicolons that are not inside a quoted string. Returns undefined if a quote is left open. */
export function splitParams(text: string): string[] | undefined {
  const parts: string[] = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted && ch === "\\" && i + 1 < text.length) {
      cur += ch + text[++i];
      continue;
    }
    if (ch === '"') quoted = !quoted;
    if (ch === ";" && !quoted) {
      parts.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (quoted) return undefined;
  parts.push(cur.trim());
  return parts;
}

export function check(text: string): Finding[] {
  const findings: Finding[] = [];
  text.split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim();
    if (line === "" || line.startsWith("#")) return;
    const parts = splitParams(line);
    if (!parts) {
      findings.push({ line: i + 1, type: line, message: "quoted string is never closed" });
      return;
    }
    for (const param of parts.slice(1)) {
      if (!param.includes("=")) findings.push({ line: i + 1, type: line, message: `parameter ${param} has no value` });
    }
  });
  return findings;
}

export function run(args: string[]): number {
  const source = args[0];
  if (source === undefined) {
    console.error("xuweb: no input file given");
    return 2;
  }
  let text: string;
  try {
    text = readFileSync(source === "-" ? 0 : source, "utf8");
  } catch {
    console.error(`xuweb: cannot read ${source}`);
    return 2;
  }
  const findings = check(text);
  for (const f of findings) console.log(`${source}:${f.line}: ${f.message}: ${f.type}`);
  return findings.length > 0 ? 1 : 0;
}
