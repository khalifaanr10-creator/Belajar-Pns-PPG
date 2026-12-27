import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string | null | undefined;
  className?: string;
  block?: boolean;
}

interface MathFormulaBlockProps {
  text: string | null | undefined;
  className?: string;
}

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
  '⁼': '=',
  '⁽': '(',
  '⁾': ')',
  'ⁿ': 'n',
  'ˣ': 'x',
  'ʸ': 'y',
  'ᵗ': 't',
  'ᵖ': 'p',
  'ᵃ': 'a',
  'ᵇ': 'b',
  'ᶜ': 'c',
  'ᵉ': 'e',
  'ⁱ': 'i',
  'ʲ': 'j',
  'ᵏ': 'k',
  'ᵐ': 'm',
  'ʳ': 'r',
  'ˢ': 's',
  'ᵘ': 'u',
  'ᵛ': 'v',
  'ʷ': 'w',
  'ᶻ': 'z',
};

const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  '₊': '+',
  '₋': '-',
  '₌': '=',
  '₍': '(',
  '₎': ')',
  'ₐ': 'a',
  'ₑ': 'e',
  'ₒ': 'o',
  'ₓ': 'x',
  'ᵢ': 'i',
  'ⱼ': 'j',
  'ₖ': 'k',
  'ₘ': 'm',
  'ₙ': 'n',
  'ₚ': 'p',
  'ᵣ': 'r',
  'ₛ': 's',
  'ₜ': 't',
  'ᵤ': 'u',
  'ᵥ': 'v',
};

const SUPER_CHARS = Object.keys(SUPERSCRIPT_MAP).join('');
const SUB_CHARS = Object.keys(SUBSCRIPT_MAP).join('');
const SUPER_RUN_RE = new RegExp(`[${SUPER_CHARS}]+`, 'g');
const SUB_RUN_RE = new RegExp(`[${SUB_CHARS}]+`, 'g');

const NON_MATH_SLASH_WORDS = new Set([
  'sd', 'mi', 'smp', 'mts', 'sma', 'ma', 'smk', 'mak', 'ppg', 'pns', 'asn', 'cpns',
  'pg', 'is', 'uraian', 'esai', 'dan', 'atau', 'bab', 'subbab', 'ya', 'tidak',
  'benar', 'salah', 'naik', 'turun', 'kiri', 'kanan', 'atas', 'bawah', 'depan',
  'belakang', 'panjang', 'lebar', 'tinggi', 'tambah', 'kurang', 'kali', 'bagi',
  'positif', 'negatif', 'genap', 'ganjil', 'besar', 'kecil', 'lama', 'baru',
  'awal', 'akhir', 'masuk', 'keluar', 'untung', 'rugi', 'debit', 'kredit',
  'km', 'jam', 'detik', 'menit', 'hari', 'minggu', 'bulan', 'tahun', 'bln', 'thn',
  'm', 'cm', 'mm', 'kg', 'g', 'gram', 'liter', 'l', 'dl', 'ml', 'ha', 'cc',
  'orang', 'buah', 'kotak', 'unit', 'pcs', 'siswa', 'guru', 'anak', 'paket',
  'lembar', 'bungkus', 'botol', 'gelas', 'meter', 'persegi', 'kubik',
  'juta', 'ribu', 'rupiah', 'rp', 'persen', 'soal', 'nomor', 'no', 'hlm', 'hal',
  'baris', 'kolom', 'sumbu', 'titik', 'garis', 'sudut', 'bidang', 'ruang',
  'modus', 'median', 'mean', 'rata', 'frekuensi', 'peluang', 'kejadian',
  'prima', 'komposit', 'bulat', 'cacah', 'asli', 'rasional', 'irasional', 'real',
  'penyebut', 'pembilang', 'faktor', 'kelipatan', 'keliling', 'luas', 'volume',
  'jarak', 'waktu', 'kecepatan', 'skala', 'rasio', 'senilai', 'berbalik',
  'sejajar', 'tegak', 'lurus', 'lancip', 'tumpul', 'siku', 'sama', 'kaki', 'sisi',
  'maks', 'min', 'max', 'std', 'var', 'pdf', 'csv', 'json', 'url', 'http', 'https',
]);

function mapRun(run: string, map: Record<string, string>): string {
  return Array.from(run)
    .map((ch) => map[ch] ?? ch)
    .join('');
}

function isNonMathSlash(left: string, right: string): boolean {
  const lClean = left.toLowerCase().replace(/[^a-z]/g, '');
  const rClean = right.toLowerCase().replace(/[^a-z]/g, '');
  if (!lClean && !rClean) return false;
  if (NON_MATH_SLASH_WORDS.has(lClean) || NON_MATH_SLASH_WORDS.has(rClean)) {
    // Allow single-letter variable fractions like m/s only if it's not a unit
    if (lClean === 'm' && (rClean === 's' || rClean === 'detik' || rClean === 'menit' || rClean === 'jam')) {
      return true;
    }
    if (lClean === 'km' || lClean === 'cm' || rClean === 'jam' || rClean === 'detik' || rClean === 'menit') {
      return true;
    }
    if (NON_MATH_SLASH_WORDS.has(lClean) && lClean.length > 1) return true;
    if (NON_MATH_SLASH_WORDS.has(rClean) && rClean.length > 1) return true;
  }
  // Uppercase Indonesian acronyms like SD/MI, PPG/PNS, KB/MB
  if (/^[A-Z]{2,}$/.test(left.trim()) && /^[A-Z]{2,}$/.test(right.trim())) return true;
  // Two Indonesian lowercase words (length >= 3 and not known math function names)
  const mathFuncs = new Set(['sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'log', 'ln', 'lim', 'det', 'mod', 'max', 'min', 'komp', 'proy', 'adj']);
  if (/^[a-z]{3,}$/.test(lClean) && /^[a-z]{3,}$/.test(rClean) && !mathFuncs.has(lClean) && !mathFuncs.has(rClean)) {
    return true;
  }
  return false;
}

function hasMathSignal(text: string): boolean {
  if (!text) return false;
  return (
    text.includes('$') ||
    text.includes('[[') ||
    /\[[^[\]]*;[^[\]]*\]/.test(text) ||
    text.includes('√') ||
    text.includes('⟨') ||
    text.includes('‖') ||
    text.includes('⌈') ||
    text.includes('⌊') ||
    text.includes('ℝ') ||
    text.includes('ℤ') ||
    text.includes('ℕ') ||
    text.includes('⊥') ||
    text.includes('∘') ||
    text.includes('±') ||
    text.includes('≤') ||
    text.includes('≥') ||
    text.includes('≠') ||
    text.includes('≈') ||
    text.includes('⇒') ||
    text.includes('⇔') ||
    text.includes('→') ||
    text.includes('∑') ||
    text.includes('∫') ||
    text.includes('∏') ||
    text.includes('∞') ||
    text.includes('π') ||
    text.includes('θ') ||
    text.includes('α') ||
    text.includes('β') ||
    text.includes('μ') ||
    text.includes('σ') ||
    text.includes('λ') ||
    text.includes('Δ') ||
    text.includes('∠') ||
    text.includes('v̂') ||
    /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣʸᵗᵖᵃᵇᶜᵉⁱʲᵏᵐ₀₁₂₃₄₅₆₇₈₉₊₋ₙₘᵢⱼₖₚₓᵤᵥ]/.test(text) ||
    /[0-9a-zA-Zθπ√)\]}‖]\s*\/\s*[0-9a-zA-Zθπ√({‖]/.test(text) ||
    /\b(?:log|lim|komp|proy)_[a-zA-Z0-9{(]/.test(text) ||
    /[a-zA-Z]_\{\s*[^}]+\s*\}/.test(text) ||
    /[a-zA-Z]_\([^)]+\)/.test(text) ||
    /\^\{[^}]+\}/.test(text)
  );
}

/**
 * Convert plain-text / Unicode math expressions into KaTeX-compatible LaTeX.
 */
function convertMathToLatex(raw: string): string {
  let s = raw.trim();

  // Normalize combining hat on single letters (e.g. v̂ -> \hat{v})
  s = s.replace(/([a-zA-Z])\u0302/g, '\\hat{$1}');
  // Normalize prime
  s = s.replace(/′/g, "'");
  // Normalize Unicode minus
  s = s.replace(/−/g, '-');

  // 1) Convert 2D JSON-style matrix [[1, 2], [3, 4]] -> \begin{bmatrix}...\end{bmatrix}
  s = s.replace(
    /\[\s*\[[^\[\]]+\](?:\s*,\s*\[[^\[\]]+\])*\s*\]/g,
    (match) => {
      const rows = Array.from(match.matchAll(/\[([^\[\]]+)\]/g)).map((m) =>
        m[1]
          .split(',')
          .map((cell) => convertInlineFragment(cell.trim()))
          .join(' & ')
      );
      return `\\begin{bmatrix} ${rows.join(' \\\\ ')} \\end{bmatrix}`;
    }
  );

  // 2) Convert semicolon-style matrix [cos θ -sin θ; sin θ cos θ] or [x'; y']
  s = s.replace(/\[([^\[\]]+;[^\[\]]+)\]/g, (_match, inner: string) => {
    // Avoid converting prose with semicolons inside long brackets
    if (inner.length > 90 && !/[0-9θπxya-zA-Z]\s*-\s*[0-9θπxya-zA-Z]/.test(inner)) {
      return _match;
    }
    const rowParts = inner.split(';').map((r) => r.trim()).filter(Boolean);
    if (rowParts.length < 2) return _match;

    const rows = rowParts.map((row) => {
      // Split cells by comma if present, otherwise by smart whitespace outside operators
      if (row.includes(',')) {
        return row
          .split(',')
          .map((c) => convertInlineFragment(c.trim()))
          .join(' & ');
      }
      // Keep expressions like "x - a", "cos θ", "-sin θ", "sin θ", "x + 1", "k 0", "0 -1"
      const tokens = tokenizeMatrixRow(row);
      return tokens.map((t) => convertInlineFragment(t)).join(' & ');
    });

    return `\\begin{bmatrix} ${rows.join(' \\\\ ')} \\end{bmatrix}`;
  });

  // 3) Convert inline math constructs
  s = convertInlineFragment(s);
  return s;
}

function tokenizeMatrixRow(row: string): string[] {
  // Collapse operators with spaces when binary (e.g. "x - a" stays one token)
  const rawTokens = row.trim().split(/\s+/);
  const result: string[] = [];
  for (let i = 0; i < rawTokens.length; i++) {
    const cur = rawTokens[i];
    const next = rawTokens[i + 1];
    const prev = result[result.length - 1];

    // Binary operator connecting previous and next token: "x", "-", "a" -> "x - a"
    if ((cur === '-' || cur === '+') && prev && next) {
      result[result.length - 1] = `${prev} ${cur} ${next}`;
      i++;
      continue;
    }
    // Trig function followed by its argument: "cos", "θ" -> "cos θ"; "-sin", "θ" -> "-sin θ"
    if (/^-?(?:sin|cos|tan|cot|sec|csc|log|ln)$/.test(cur) && next) {
      result.push(`${cur} ${next}`);
      i++;
      continue;
    }
    result.push(cur);
  }
  return result;
}

function convertInlineFragment(input: string): string {
  let s = input;

  // Preserve already-created \begin{bmatrix}...\end{bmatrix}
  const savedBlocks: string[] = [];
  s = s.replace(/\\begin\{bmatrix\}[\s\S]*?\\end\{bmatrix\}/g, (m) => {
    const id = `__MAT_${savedBlocks.length}__`;
    savedBlocks.push(m);
    return id;
  });

  // Convert explicit base-superscript logarithms like ᵃlog, ᵇlog, ³log, ¹⁰log, ᵉlog
  s = s.replace(
    new RegExp(`([${SUPER_CHARS}]+)\\s*log\\b`, 'g'),
    (_m, sup: string) => `{}^{${mapRun(sup, SUPERSCRIPT_MAP)}}\\!\\log`
  );

  // Convert roots: ⁿ√(expr), ³√(expr), √(expr), ⁿ√x, √x
  s = s.replace(
    new RegExp(`([${SUPER_CHARS}])√\\(([^()]+)\\)`, 'g'),
    (_m, idx: string, inner: string) => `\\sqrt[${mapRun(idx, SUPERSCRIPT_MAP)}]{${inner}}`
  );
  s = s.replace(
    new RegExp(`([${SUPER_CHARS}])√([a-zA-Z0-9]+)`, 'g'),
    (_m, idx: string, inner: string) => `\\sqrt[${mapRun(idx, SUPERSCRIPT_MAP)}]{${inner}}`
  );
  s = s.replace(/√\(([^()]+)\)/g, (_m, inner: string) => `\\sqrt{${inner}}`);
  s = s.replace(/√([0-9]+(?:[.,][0-9]+)?|[a-zA-Z]+)/g, (_m, inner: string) => `\\sqrt{${inner}}`);
  s = s.replace(/√/g, '\\sqrt{}');

  // Convert norm ‖...‖, floor ⌊...⌋, ceiling ⌈...⌉, angle brackets ⟨...⟩
  s = s.replace(/‖([^‖]+)‖/g, '\\|$1\\|');
  s = s.replace(/⌊([^⌋]+)⌋/g, '\\lfloor $1 \\rfloor');
  s = s.replace(/⌈([^⌉]+)⌉/g, '\\lceil $1 \\rceil');
  s = s.replace(/⟨([^⟩]+)⟩/g, '\\langle $1 \\rangle');

  // Convert komp_u, proy_u, M_(...)
  s = s.replace(/\b(komp|proy)_([a-zA-Z0-9]+)/g, '\\operatorname{$1}_{$2}');
  s = s.replace(/([a-zA-Z])_\(([^()]+)\)/g, '$1_{$2}');

  // Convert Unicode superscripts & subscripts BEFORE fractions so they sit cleanly inside \frac
  s = s.replace(SUPER_RUN_RE, (run) => `^{${mapRun(run, SUPERSCRIPT_MAP)}}`);
  s = s.replace(SUB_RUN_RE, (run) => `_{${mapRun(run, SUBSCRIPT_MAP)}}`);

  // Convert fractions iteratively:
  // (a) Parenthesized numerator & denominator: (expr) / (expr)
  for (let pass = 0; pass < 3; pass++) {
    s = s.replace(
      /\(([^()]+)\)\s*\/\s*\(([^()]+)\)/g,
      '\\frac{$1}{$2}'
    );
  }
  // (b) Parenthesized numerator / simple denominator: (u · v) / \|u\| or (x + 1) / 2
  s = s.replace(
    /\(([^()]+)\)\s*\/\s*(\\[a-zA-Z]+\{[^}]*\}|\\\|[^|]+\\\||[0-9a-zA-Zπθ^_{}'-]+)/g,
    '\\frac{$1}{$2}'
  );
  // (c) Simple numerator / parenthesized denominator: 2 / (x - 3)
  s = s.replace(
    /(-?(?:\\sqrt\{[^}]+\}|[0-9a-zA-Zπθ]+(?:\^\{[^}]+\}|_\{[^}]+\})*))\s*\/\s*\(([^()]+)\)/g,
    '\\frac{$1}{$2}'
  );
  // (d) Function or simple fractions like P(x)/Q(x), 3/5, -10/\sqrt{5}, a_{n}/b_{m}, 1/k
  s = s.replace(
    /([A-Za-z]\([A-Za-z0-9,\s]+\))\s*\/\s*([A-Za-z]\([A-Za-z0-9,\s]+\))/g,
    '\\frac{$1}{$2}'
  );
  s = s.replace(
    /(?<![\\a-zA-Z0-9])(-?(?:\\sqrt\{[^}]+\}|\\hat\{[^}]+\}|[0-9]+(?:[.,][0-9]+)?|[a-zA-Zπθαβ])(?:\^\{[^}]+\}|_\{[^}]+\})*)\s*\/\s*((?:\\sqrt\{[^}]+\}|\\hat\{[^}]+\}|[0-9]+(?:[.,][0-9]+)?|[a-zA-Zπθαβ])(?:\^\{[^}]+\}|_\{[^}]+\})*)(?![a-zA-Z0-9])/g,
    (_m, num: string, den: string) => {
      if (isNonMathSlash(num, den)) return `${num}/${den}`;
      return `\\frac{${num}}{${den}}`;
    }
  );

  // Convert standard functions to upright math operators
  s = s.replace(/(?<!\\)\b(sin|cos|tan|cot|sec|csc|log|ln|lim|det|arcsin|arccos|arctan)\b/g, '\\$1');

  // Convert Unicode symbols to LaTeX commands
  const symbolPairs: Array<[RegExp, string]> = [
    [/ℝ/g, '\\mathbb{R}'],
    [/ℤ/g, '\\mathbb{Z}'],
    [/ℕ/g, '\\mathbb{N}'],
    [/ℚ/g, '\\mathbb{Q}'],
    [/⊥/g, '\\perp '],
    [/∥/g, '\\parallel '],
    [/∘/g, '\\circ '],
    [/±/g, '\\pm '],
    [/∓/g, '\\mp '],
    [/·/g, '\\cdot '],
    [/×/g, '\\times '],
    [/÷/g, '\\div '],
    [/≤/g, '\\le '],
    [/≥/g, '\\ge '],
    [/≠/g, '\\ne '],
    [/≈/g, '\\approx '],
    [/≡/g, '\\equiv '],
    [/⇒/g, '\\Rightarrow '],
    [/⇔/g, '\\Leftrightarrow '],
    [/→/g, '\\to '],
    [/←/g, '\\leftarrow '],
    [/∞/g, '\\infty '],
    [/∑/g, '\\sum '],
    [/∏/g, '\\prod '],
    [/∫/g, '\\int '],
    [/∂/g, '\\partial '],
    [/Δ/g, '\\Delta '],
    [/∈/g, '\\in '],
    [/∉/g, '\\notin '],
    [/⊂/g, '\\subset '],
    [/⊆/g, '\\subseteq '],
    [/∪/g, '\\cup '],
    [/∩/g, '\\cap '],
    [/∅/g, '\\emptyset '],
    [/∀/g, '\\forall '],
    [/∃/g, '\\exists '],
    [/∠/g, '\\angle '],
    [/°/g, '^\\circ'],
    [/π/g, '\\pi '],
    [/θ/g, '\\theta '],
    [/α/g, '\\alpha '],
    [/β/g, '\\beta '],
    [/γ/g, '\\gamma '],
    [/λ/g, '\\lambda '],
    [/μ/g, '\\mu '],
    [/σ/g, '\\sigma '],
    [/φ|ϕ/g, '\\phi '],
    [/ω/g, '\\omega '],
    [/ρ/g, '\\rho '],
    [/τ/g, '\\tau '],
    [/ψ/g, '\\psi '],
  ];
  for (const [re, repl] of symbolPairs) {
    s = s.replace(re, repl);
  }

  // Restore saved matrix blocks
  savedBlocks.forEach((blk, idx) => {
    s = s.replace(`__MAT_${idx}__`, blk);
  });

  return s;
}

function renderKatexHtml(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      trust: false,
      strict: false,
    });
  } catch {
    return '';
  }
}

interface TextSegment {
  type: 'text' | 'inline-math' | 'block-math';
  value: string;
}

/**
 * Splits Indonesian prose into plain-text segments and math-expression segments
 * so words remain crisp Plus Jakarta Sans while equations, fractions, matrices,
 * roots, vectors, and powers render as genuine KaTeX typography.
 */
function segmentMixedText(input: string): TextSegment[] {
  if (!input) return [];

  // 1) Respect explicit $$...$$ and $...$ delimiters first
  const explicitParts: TextSegment[] = [];
  const delimRe = /(\$\$[\s\S]+?\$\$|\$[^$\n]+\$)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  while ((match = delimRe.exec(input)) !== null) {
    if (match.index > lastIdx) {
      explicitParts.push({ type: 'text', value: input.slice(lastIdx, match.index) });
    }
    const token = match[0];
    if (token.startsWith('$$') && token.endsWith('$$')) {
      explicitParts.push({ type: 'block-math', value: token.slice(2, -2).trim() });
    } else {
      explicitParts.push({ type: 'inline-math', value: token.slice(1, -1).trim() });
    }
    lastIdx = match.index + token.length;
  }
  if (lastIdx < input.length) {
    explicitParts.push({ type: 'text', value: input.slice(lastIdx) });
  }

  // 2) Auto-detect inline math expressions inside plain text segments
  const result: TextSegment[] = [];
  for (const part of explicitParts) {
    if (part.type !== 'text') {
      result.push(part);
      continue;
    }
    if (!hasMathSignal(part.value)) {
      result.push(part);
      continue;
    }
    result.push(...autoDetectInlineMath(part.value));
  }
  return result;
}

const INLINE_MATH_TOKEN_RE = new RegExp(
  [
    // 2D JSON matrix [[...], [...]]
    String.raw`\[\s*\[[^\[\]]+\](?:\s*,\s*\[[^\[\]]+\])*\s*\]`,
    // Semicolon matrix [a b; c d]
    String.raw`\[[^\[\]]+;[^\[\]]+\]`,
    // Parenthesized fraction (expr)/(expr) or (expr)/term
    String.raw`\([^()]{1,48}\)\s*\/\s*(?:\([^()]{1,48}\)|\\[a-zA-Z]+\{[^}]*\}|‖[^‖]+‖|[−-]?[0-9a-zA-Zπθ√${SUPER_CHARS}${SUB_CHARS}]+)`,
    // Simple numerator / parenthesized denominator
    String.raw`[−-]?[0-9a-zA-Zπθ√${SUPER_CHARS}${SUB_CHARS}]+\s*\/\s*\([^()]{1,48}\)`,
    // Vector angle brackets ⟨...⟩
    String.raw`⟨[^⟩]{1,60}⟩`,
    // Norm ‖...‖
    String.raw`‖[^‖]{1,24}‖`,
    // Floor / ceiling
    String.raw`⌊[^⌋]{1,24}⌋`,
    String.raw`⌈[^⌉]{1,24}⌉`,
    // Root ⁿ√(...) or √(...) or √term
    String.raw`[${SUPER_CHARS}]?√(?:\([^()]{1,48}\)|[0-9a-zA-Zπθ${SUPER_CHARS}${SUB_CHARS}]+)`,
    // Explicit subscript log / komp / proy
    String.raw`(?:[${SUPER_CHARS}]+log\s*(?:\([^()]{1,32}\)|[0-9a-zA-Z]+)?|(?:komp|proy)_[a-zA-Z0-9]+\s+[a-zA-Z])`,
    // Simple fraction a/b (filtered later for non-math words)
    String.raw`(?<![a-zA-Z0-9])(?:[−-]?[A-Za-z]\([A-Za-z0-9,\s]+\)|[−-]?[0-9]+(?:[.,][0-9]+)?|[−-]?[a-zA-Zπθαβ][${SUPER_CHARS}${SUB_CHARS}]*)\s*\/\s*(?:[A-Za-z]\([A-Za-z0-9,\s]+\)|[0-9]+(?:[.,][0-9]+)?|[a-zA-Zπθαβ][${SUPER_CHARS}${SUB_CHARS}]*)(?![a-zA-Z0-9])`,
    // Identifier or number with Unicode superscript/subscript, hat, or underscore braces
    String.raw`(?:[a-zA-Zθπαβλμσρτ]\u0302|[a-zA-Z0-9)θπαβλμσρτ]+(?:[${SUPER_CHARS}${SUB_CHARS}]+|_\([^)]+\)|_\{[^}]+\}))`,
    // Standalone special Unicode math symbols
    String.raw`[ℝℤℕℚ⊥∥∘±∓·≤≥≠≈≡⇒⇔→←∞∑∏∫∂Δ∈∉⊂⊆∪∩∅∀∃∠πθαβγλμσφωρτψ]`,
  ].join('|'),
  'g'
);

function autoDetectInlineMath(text: string): TextSegment[] {
  const out: TextSegment[] = [];
  let cursor = 0;
  let m: RegExpExecArray | null;
  INLINE_MATH_TOKEN_RE.lastIndex = 0;

  while ((m = INLINE_MATH_TOKEN_RE.exec(text)) !== null) {
    const raw = m[0];
    const start = m.index;

    // Skip non-math Indonesian slashes (e.g., SD/MI, PPG/PNS, km/jam, dan/atau)
    if (/^[^([⟨‖⌊⌈√]+\/[^([⟨‖⌊⌈√]+$/.test(raw) && !raw.includes('√')) {
      const slashIdx = raw.indexOf('/');
      const left = raw.slice(0, slashIdx).trim();
      const right = raw.slice(slashIdx + 1).trim();
      if (isNonMathSlash(left, right)) {
        continue;
      }
      // Also skip dates like 24/09 or URLs
      const before = text.slice(Math.max(0, start - 6), start);
      const after = text.slice(start + raw.length, start + raw.length + 5);
      if (/https?:$/i.test(before) || /^\/\d{2,4}/.test(after) || /\d+\/$/.test(before)) {
        continue;
      }
    }

    if (start > cursor) {
      out.push({ type: 'text', value: text.slice(cursor, start) });
    }
    out.push({ type: 'inline-math', value: convertMathToLatex(raw) });
    cursor = start + raw.length;
  }

  if (cursor < text.length) {
    out.push({ type: 'text', value: text.slice(cursor) });
  }
  return out;
}

const KatexSpan: React.FC<{ latex: string; displayMode: boolean; fallback: string }> = ({
  latex,
  displayMode,
  fallback,
}) => {
  const html = useMemo(() => renderKatexHtml(latex, displayMode), [latex, displayMode]);
  if (!html) {
    return <span>{fallback}</span>;
  }
  if (displayMode) {
    return (
      <span
        className="block overflow-x-auto py-1 text-center [&_.katex-display]:my-0.5 [&_.katex]:text-[1.02em]"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return (
    <span
      className="inline-block align-baseline [&_.katex]:text-[1.02em] [&_.katex-html]:leading-none"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

/**
 * Renders mixed Indonesian prose and genuine KaTeX mathematical equations
 * (stacked fractions, matrices, roots, powers, subscripts, vectors, Greek symbols).
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '', block = false }) => {
  const segments = useMemo(() => segmentMixedText(text ?? ''), [text]);

  if (!text) return null;

  const Wrapper = block ? 'div' : 'span';
  return (
    <Wrapper className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
        }
        if (seg.type === 'block-math') {
          return <KatexSpan key={idx} latex={seg.value} displayMode fallback={seg.value} />;
        }
        return <KatexSpan key={idx} latex={seg.value} displayMode={false} fallback={seg.value} />;
      })}
    </Wrapper>
  );
};

/**
 * Splits a formula field safely on newlines or top-level semicolons (never inside [...]).
 */
function splitFormulaLines(raw: string): string[] {
  const lines: string[] = [];
  let buf = '';
  let bracketDepth = 0;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === '[') bracketDepth++;
    else if (ch === ']' && bracketDepth > 0) bracketDepth--;

    if ((ch === '\n' || ch === '\r') && bracketDepth === 0) {
      if (buf.trim()) lines.push(buf.trim());
      buf = '';
      continue;
    }
    if (ch === ';' && bracketDepth === 0 && raw[i + 1] === ' ') {
      if (buf.trim()) lines.push(buf.trim());
      buf = '';
      continue;
    }
    buf += ch;
  }
  if (buf.trim()) lines.push(buf.trim());
  return lines;
}

/**
 * Determines whether a single line looks predominantly like a pure formula
 * (safe to render in KaTeX display mode) vs mixed explanatory sentence.
 */
function isPureFormulaLine(line: string): boolean {
  if (line.includes('$$')) return false;
  if (line.includes(': ')) return false;
  if (/\\(?:frac|begin|det|vec|times|cdot|langle|rangle|quad)\b/.test(line)) return true;
  // Exclude lines with lots of Indonesian prose words (after stripping LaTeX commands/environments)
  const stripped = line
    .replace(/\\(?:begin|end)\{[^}]*\}/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/\[[^\]]*\]/g, ' ');
  const words = stripped.match(/[a-zA-Z]{4,}/g) ?? [];
  const mathWords = new Set(['sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'log', 'det', 'adj', 'komp', 'proy', 'lim', 'mod', 'luas', 'keliling', 'volume']);
  const proseWords = words.filter((w) => !mathWords.has(w.toLowerCase()));
  return proseWords.length <= 2 && /[=<>≤≥≠≈+\-×÷·√/\[\]⟨⟩\\]/.test(line);
}

/**
 * Renders structured formula lists as crisp centered KaTeX display equations
 * with fallback to MathText for prose-heavy labeled formulas.
 */
export const MathFormulaBlock: React.FC<MathFormulaBlockProps> = ({ text, className = '' }) => {
  const lines = useMemo(() => splitFormulaLines(text ?? ''), [text]);

  if (!text || lines.length === 0) return null;

  return (
    <div className={`space-y-2 ${className}`}>
      {lines.map((line, idx) => {
        if (isPureFormulaLine(line)) {
          const latex = convertMathToLatex(line);
          return (
            <div
              key={idx}
              className="rounded-lg border border-[#E5DEC9] bg-white px-4 py-2.5 text-[#0F2547] overflow-x-auto"
            >
              <KatexSpan latex={latex} displayMode fallback={line} />
            </div>
          );
        }
        // Labelled formula: "Luas: L = p × l" or mixed prose line
        const colonIdx = line.indexOf(': ');
        if (colonIdx > 0 && colonIdx < 42) {
          const label = line.slice(0, colonIdx).trim();
          const expr = line.slice(colonIdx + 2).trim();
          if (isPureFormulaLine(expr)) {
            return (
              <div
                key={idx}
                className="rounded-lg border border-[#E5DEC9] bg-white px-4 py-2.5 text-[#0F2547] overflow-x-auto"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                  {label}
                </div>
                <KatexSpan latex={convertMathToLatex(expr)} displayMode fallback={expr} />
              </div>
            );
          }
        }
        return (
          <div
            key={idx}
            className="rounded-lg border border-[#E5DEC9] bg-white px-4 py-2.5 text-sm text-[#0F2547] leading-relaxed"
          >
            <MathText text={line} />
          </div>
        );
      })}
    </div>
  );
};
