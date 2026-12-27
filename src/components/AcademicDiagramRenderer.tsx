import React from 'react';
import type { VisualDiagramKind, VisualDiagramSpec } from '../types/user';

export function parseDiagramJson(raw?: string): VisualDiagramSpec | null {
  if (!raw || raw.trim() === '' || raw.trim() === 'null') return null;
  try {
    const parsed = JSON.parse(raw) as VisualDiagramSpec;
    if (!parsed || !parsed.kind || parsed.kind === 'none') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function inferDiagramFromText(title: string, extraText = ''): VisualDiagramSpec | null {
  const txt = `${title} ${extraText}`.toLowerCase();
  const match = (kw: string) => txt.includes(kw);

  if (match('kubus')) {
    return {
      kind: 'kubus',
      title: 'Ilustrasi Bangun Ruang: Kubus',
      subtitle: 'Semua sisi sama panjang (V = s³ · L = 6 × s²)',
      dimensions: { sisi: 's' },
    };
  }
  if (match('balok')) {
    return {
      kind: 'balok',
      title: 'Ilustrasi Bangun Ruang: Balok',
      subtitle: 'V = p × l × t · L = 2(pl + pt + lt)',
      dimensions: { panjang: 'p', lebar: 'l', tinggi: 't' },
    };
  }
  if (match('tabung') || match('silinder')) {
    return {
      kind: 'tabung',
      title: 'Ilustrasi Bangun Ruang: Tabung',
      subtitle: 'V = π × r² × t',
      dimensions: { jariJari: 'r', tinggi: 't' },
    };
  }
  if (match('kerucut')) {
    return {
      kind: 'kerucut',
      title: 'Ilustrasi Bangun Ruang: Kerucut',
      subtitle: 'V = 1/3 × π × r² × t',
      dimensions: { jariJari: 'r', tinggi: 't' },
    };
  }
  if (match('limas')) {
    return {
      kind: 'limas',
      title: 'Ilustrasi Bangun Ruang: Limas Segiempat',
      subtitle: 'V = 1/3 × Luas Alas × t',
      dimensions: { panjang: 'p', lebar: 'l', tinggi: 't' },
    };
  }
  if (match('prisma')) {
    return {
      kind: 'prisma_segitiga',
      title: 'Ilustrasi Bangun Ruang: Prisma Segitiga',
      subtitle: 'V = Luas Alas Segitiga × Tinggi Prisma',
      dimensions: { alas: 'a', tinggi: 't' },
    };
  }
  if (match('bola')) {
    return {
      kind: 'bola',
      title: 'Ilustrasi Bangun Ruang: Bola',
      subtitle: 'V = 4/3 × π × r³ · L = 4 × π × r²',
      dimensions: { jariJari: 'r' },
    };
  }
  if (match('diagram batang') || (match('statistik') && match('batang'))) {
    return {
      kind: 'diagram_batang',
      title: 'Contoh Diagram Batang Data',
      subtitle: 'Perbandingan frekuensi data per kategori',
      labels: ['Data A', 'Data B', 'Data C', 'Data D'],
      values: [12, 18, 10, 22],
      unit: '',
    };
  }
  if (match('diagram lingkaran')) {
    return {
      kind: 'diagram_lingkaran',
      title: 'Contoh Diagram Lingkaran',
      subtitle: 'Proporsi bagian terhadap keseluruhan 100%',
      labels: ['Bagian A', 'Bagian B', 'Bagian C', 'Bagian D'],
      values: [40, 25, 20, 15],
      unit: '%',
    };
  }
  if (match('diagram garis') || match('grafik perkembangan')) {
    return {
      kind: 'diagram_garis',
      title: 'Contoh Diagram Garis',
      subtitle: 'Pola perubahan nilai antar waktu',
      labels: ['Tahap 1', 'Tahap 2', 'Tahap 3', 'Tahap 4'],
      values: [60, 72, 68, 86],
      unit: '',
    };
  }
  if (match('koordinat') || match('persamaan garis') || match('fungsi linear')) {
    return {
      kind: 'grafik_koordinat',
      title: 'Grafik Koordinat Kartesius',
      subtitle: 'Hubungan sumbu mendatar (X) dan sumbu tegak (Y)',
      labels: ['A(1,2)', 'B(2,4)', 'C(3,6)'],
      values: [2, 4, 6],
    };
  }
  if (match('trapesium')) {
    return {
      kind: 'trapesium',
      title: 'Ilustrasi Bangun Datar: Trapesium',
      subtitle: 'L = ½ × (a + b) × t',
      dimensions: { atas: 'a', bawah: 'b', tinggi: 't' },
    };
  }
  if (match('jajargenjang') || match('jajar genjang')) {
    return {
      kind: 'jajargenjang',
      title: 'Ilustrasi Bangun Datar: Jajargenjang',
      subtitle: 'L = alas × tinggi',
      dimensions: { alas: 'a', tinggi: 't' },
    };
  }
  if (match('belah ketupat') || match('layang')) {
    return {
      kind: 'belah_ketupat',
      title: 'Ilustrasi Bangun Datar: Belah Ketupat',
      subtitle: 'L = ½ × d₁ × d₂',
      dimensions: { diagonal1: 'd₁', diagonal2: 'd₂' },
    };
  }
  if (match('persegi panjang')) {
    return {
      kind: 'persegi_panjang',
      title: 'Ilustrasi Bangun Datar: Persegi Panjang',
      subtitle: 'L = p × l · K = 2(p + l)',
      dimensions: { panjang: 'p', lebar: 'l' },
    };
  }
  if (match('persegi')) {
    return {
      kind: 'persegi',
      title: 'Ilustrasi Bangun Datar: Persegi',
      subtitle: 'L = s × s · K = 4 × s',
      dimensions: { sisi: 's' },
    };
  }
  if (match('segitiga')) {
    return {
      kind: 'segitiga',
      title: 'Ilustrasi Bangun Datar: Segitiga',
      subtitle: 'L = ½ × a × t',
      dimensions: { alas: 'a', tinggi: 't' },
    };
  }
  if (match('lingkaran')) {
    return {
      kind: 'lingkaran',
      title: 'Ilustrasi Bangun Datar: Lingkaran',
      subtitle: 'L = π × r² · K = 2 × π × r',
      dimensions: { jariJari: 'r' },
    };
  }
  if (match('pecahan')) {
    return {
      kind: 'pecahan_visual',
      title: 'Visualisasi Konsep Pecahan',
      subtitle: 'Bagian arsir (pembilang) dari keseluruhan bagian sama besar (penyebut)',
      dimensions: { pecahanPembilang: 3, pecahanPenyebut: 4 },
    };
  }
  return null;
}

const CHART_PALETTE = ['#0F2547', '#C89B3C', '#15803D', '#2B5B9E', '#D97706', '#6B7280'];

function renderSvgContent(spec: VisualDiagramSpec): React.ReactNode {
  const d = spec.dimensions || {};
  const kind: VisualDiagramKind = spec.kind;

  switch (kind) {
    case 'persegi': {
      const s = d.sisi || 's';
      return (
        <svg viewBox="0 0 320 190" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <rect x="95" y="28" width="120" height="120" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.5" />
          <path d="M 95 40 L 107 40 L 107 28" fill="none" stroke="#C89B3C" strokeWidth="1.8" />
          <path d="M 203 148 L 203 136 L 215 136" fill="none" stroke="#C89B3C" strokeWidth="1.8" />
          <line x1="150" y1="22" x2="150" y2="34" stroke="#C89B3C" strokeWidth="2" />
          <line x1="209" y1="88" x2="221" y2="88" stroke="#C89B3C" strokeWidth="2" />
          <text x="155" y="168" textAnchor="middle" className="fill-[#0F2547] text-[13px] font-bold">
            s = {s}
          </text>
          <text x="228" y="92" textAnchor="start" className="fill-[#0F2547] text-[13px] font-bold">
            s = {s}
          </text>
        </svg>
      );
    }

    case 'persegi_panjang': {
      const p = d.panjang || 'p';
      const l = d.lebar || 'l';
      return (
        <svg viewBox="0 0 340 190" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <rect x="65" y="36" width="190" height="106" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.5" />
          <path d="M 65 48 L 77 48 L 77 36" fill="none" stroke="#C89B3C" strokeWidth="1.8" />
          <text x="160" y="164" textAnchor="middle" className="fill-[#0F2547] text-[13px] font-bold">
            p = {p}
          </text>
          <text x="266" y="93" textAnchor="start" className="fill-[#0F2547] text-[13px] font-bold">
            l = {l}
          </text>
        </svg>
      );
    }

    case 'segitiga': {
      const a = d.alas || 'a';
      const t = d.tinggi || 't';
      return (
        <svg viewBox="0 0 320 190" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <polygon points="65,146 255,146 150,32" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.5" />
          <line x1="150" y1="32" x2="150" y2="146" stroke="#C89B3C" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M 150 134 L 162 134 L 162 146" fill="none" stroke="#C89B3C" strokeWidth="1.8" />
          <text x="158" y="96" className="fill-[#9A7220] text-[12px] font-bold">
            t = {t}
          </text>
          <text x="160" y="168" textAnchor="middle" className="fill-[#0F2547] text-[13px] font-bold">
            a = {a}
          </text>
        </svg>
      );
    }

    case 'lingkaran': {
      const r = d.jariJari || 'r';
      return (
        <svg viewBox="0 0 320 190" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <circle cx="160" cy="94" r="64" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.5" />
          <circle cx="160" cy="94" r="3.5" fill="#0F2547" />
          <line x1="160" y1="94" x2="224" y2="94" stroke="#C89B3C" strokeWidth="2.2" />
          <text x="192" y="86" textAnchor="middle" className="fill-[#0F2547] text-[13px] font-bold">
            r = {r}
          </text>
          {d.diameter && (
            <text x="160" y="176" textAnchor="middle" className="fill-[#4A5568] text-[12px] font-semibold">
              d = {d.diameter}
            </text>
          )}
        </svg>
      );
    }

    case 'jajargenjang': {
      const a = d.alas || 'a';
      const t = d.tinggi || 't';
      return (
        <svg viewBox="0 0 340 190" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <polygon points="95,40 265,40 230,145 60,145" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.5" />
          <line x1="95" y1="40" x2="95" y2="145" stroke="#C89B3C" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M 95 133 L 107 133 L 107 145" fill="none" stroke="#C89B3C" strokeWidth="1.8" />
          <text x="103" y="96" className="fill-[#9A7220] text-[12px] font-bold">
            t = {t}
          </text>
          <text x="145" y="167" textAnchor="middle" className="fill-[#0F2547] text-[13px] font-bold">
            a = {a}
          </text>
        </svg>
      );
    }

    case 'trapesium': {
      const atas = d.atas || 'a';
      const bawah = d.bawah || 'b';
      const t = d.tinggi || 't';
      return (
        <svg viewBox="0 0 340 190" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <polygon points="105,42 235,42 275,146 65,146" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.5" />
          <line x1="105" y1="42" x2="105" y2="146" stroke="#C89B3C" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M 105 134 L 117 134 L 117 146" fill="none" stroke="#C89B3C" strokeWidth="1.8" />
          <text x="170" y="32" textAnchor="middle" className="fill-[#0F2547] text-[12px] font-bold">
            a = {atas}
          </text>
          <text x="113" y="98" className="fill-[#9A7220] text-[12px] font-bold">
            t = {t}
          </text>
          <text x="170" y="168" textAnchor="middle" className="fill-[#0F2547] text-[12px] font-bold">
            b = {bawah}
          </text>
        </svg>
      );
    }

    case 'belah_ketupat': {
      const d1 = d.diagonal1 || 'd₁';
      const d2 = d.diagonal2 || 'd₂';
      return (
        <svg viewBox="0 0 320 190" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <polygon points="160,24 250,95 160,166 70,95" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.5" />
          <line x1="70" y1="95" x2="250" y2="95" stroke="#C89B3C" strokeWidth="1.8" strokeDasharray="5 4" />
          <line x1="160" y1="24" x2="160" y2="166" stroke="#15803D" strokeWidth="1.8" strokeDasharray="5 4" />
          <text x="206" y="88" className="fill-[#9A7220] text-[12px] font-bold">
            {d1}
          </text>
          <text x="168" y="64" className="fill-[#15803D] text-[12px] font-bold">
            {d2}
          </text>
        </svg>
      );
    }

    case 'kubus': {
      const s = d.sisi || 's';
      return (
        <svg viewBox="0 0 320 200" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <polygon points="85,68 185,68 185,168 85,168" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.4" />
          <polygon points="85,68 125,36 225,36 185,68" fill="#E5DEC9" stroke="#0F2547" strokeWidth="2.4" />
          <polygon points="185,68 225,36 225,136 185,168" fill="#FAF7F0" stroke="#0F2547" strokeWidth="2.4" />
          <line x1="125" y1="36" x2="125" y2="136" stroke="#0F2547" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="125" y1="136" x2="85" y2="168" stroke="#0F2547" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="125" y1="136" x2="225" y2="136" stroke="#0F2547" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="135" y="185" textAnchor="middle" className="fill-[#0F2547] text-[12px] font-bold">
            s = {s}
          </text>
          <text x="234" y="92" className="fill-[#9A7220] text-[12px] font-bold">
            s = {s}
          </text>
        </svg>
      );
    }

    case 'balok': {
      const p = d.panjang || 'p';
      const l = d.lebar || 'l';
      const t = d.tinggi || 't';
      return (
        <svg viewBox="0 0 340 200" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <polygon points="65,78 215,78 215,162 65,162" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.4" />
          <polygon points="65,78 110,42 260,42 215,78" fill="#E5DEC9" stroke="#0F2547" strokeWidth="2.4" />
          <polygon points="215,78 260,42 260,126 215,162" fill="#FAF7F0" stroke="#0F2547" strokeWidth="2.4" />
          <line x1="110" y1="42" x2="110" y2="126" stroke="#0F2547" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="110" y1="126" x2="65" y2="162" stroke="#0F2547" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="110" y1="126" x2="260" y2="126" stroke="#0F2547" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="140" y="181" textAnchor="middle" className="fill-[#0F2547] text-[12px] font-bold">
            p = {p}
          </text>
          <text x="245" y="152" className="fill-[#9A7220] text-[12px] font-bold">
            l = {l}
          </text>
          <text x="268" y="88" className="fill-[#0F2547] text-[12px] font-bold">
            t = {t}
          </text>
        </svg>
      );
    }

    case 'tabung': {
      const r = d.jariJari || 'r';
      const t = d.tinggi || 't';
      return (
        <svg viewBox="0 0 320 200" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <path d="M 100 50 L 100 148 A 60 20 0 0 0 220 148 L 220 50 Z" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.4" />
          <ellipse cx="160" cy="50" rx="60" ry="20" fill="#E5DEC9" stroke="#0F2547" strokeWidth="2.4" />
          <path d="M 100 148 A 60 20 0 0 1 220 148" fill="none" stroke="#0F2547" strokeWidth="1.4" strokeDasharray="4 4" />
          <circle cx="160" cy="50" r="3" fill="#0F2547" />
          <line x1="160" y1="50" x2="220" y2="50" stroke="#C89B3C" strokeWidth="2" />
          <text x="190" y="44" textAnchor="middle" className="fill-[#0F2547] text-[12px] font-bold">
            r = {r}
          </text>
          <text x="232" y="106" className="fill-[#0F2547] text-[12px] font-bold">
            t = {t}
          </text>
        </svg>
      );
    }

    case 'kerucut': {
      const r = d.jariJari || 'r';
      const t = d.tinggi || 't';
      return (
        <svg viewBox="0 0 320 200" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <path d="M 160 28 L 95 148 A 65 20 0 0 0 225 148 Z" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.4" />
          <path d="M 95 148 A 65 20 0 0 1 225 148" fill="none" stroke="#0F2547" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="160" y1="28" x2="160" y2="148" stroke="#C89B3C" strokeWidth="2" strokeDasharray="4 4" />
          <line x1="160" y1="148" x2="225" y2="148" stroke="#15803D" strokeWidth="2" />
          <text x="168" y="100" className="fill-[#9A7220] text-[12px] font-bold">
            t = {t}
          </text>
          <text x="194" y="142" textAnchor="middle" className="fill-[#15803D] text-[12px] font-bold">
            r = {r}
          </text>
        </svg>
      );
    }

    case 'limas': {
      const t = d.tinggi || 't';
      const p = d.panjang || d.sisi || 's';
      return (
        <svg viewBox="0 0 320 200" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <polygon points="75,154 205,154 245,122 115,122" fill="#E5DEC9" stroke="#0F2547" strokeWidth="2" />
          <polygon points="160,30 75,154 205,154" fill="#F3EDE0" fillOpacity="0.82" stroke="#0F2547" strokeWidth="2.4" />
          <polygon points="160,30 205,154 245,122" fill="#FAF7F0" fillOpacity="0.85" stroke="#0F2547" strokeWidth="2.4" />
          <line x1="160" y1="30" x2="115" y2="122" stroke="#0F2547" strokeWidth="1.4" strokeDasharray="4 4" />
          <line x1="160" y1="30" x2="160" y2="138" stroke="#C89B3C" strokeWidth="2" strokeDasharray="4 4" />
          <text x="168" y="96" className="fill-[#9A7220] text-[12px] font-bold">
            t = {t}
          </text>
          <text x="140" y="176" textAnchor="middle" className="fill-[#0F2547] text-[12px] font-bold">
            alas = {p}
          </text>
        </svg>
      );
    }

    case 'prisma_segitiga': {
      const a = d.alas || 'a';
      const t = d.tinggi || 't';
      return (
        <svg viewBox="0 0 340 200" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <polygon points="80,155 180,155 130,68" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.4" />
          <polygon points="130,68 210,42 260,129 180,155" fill="#E5DEC9" stroke="#0F2547" strokeWidth="2.4" />
          <line x1="80" y1="155" x2="160" y2="129" stroke="#0F2547" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="160" y1="129" x2="210" y2="42" stroke="#0F2547" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="160" y1="129" x2="260" y2="129" stroke="#0F2547" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="130" y="175" textAnchor="middle" className="fill-[#0F2547] text-[12px] font-bold">
            a = {a}
          </text>
          <text x="235" y="152" className="fill-[#9A7220] text-[12px] font-bold">
            t prisma = {t}
          </text>
        </svg>
      );
    }

    case 'bola': {
      const r = d.jariJari || 'r';
      return (
        <svg viewBox="0 0 320 200" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <circle cx="160" cy="100" r="66" fill="#F3EDE0" stroke="#0F2547" strokeWidth="2.4" />
          <ellipse cx="160" cy="100" rx="66" ry="18" fill="none" stroke="#0F2547" strokeWidth="1.6" strokeDasharray="4 4" />
          <circle cx="160" cy="100" r="3.5" fill="#0F2547" />
          <line x1="160" y1="100" x2="226" y2="100" stroke="#C89B3C" strokeWidth="2.2" />
          <text x="193" y="92" textAnchor="middle" className="fill-[#0F2547] text-[12px] font-bold">
            r = {r}
          </text>
        </svg>
      );
    }

    case 'pecahan_visual': {
      const num = Math.max(1, Math.min(12, Number(d.pecahanPembilang || 3)));
      const den = Math.max(num, Math.min(12, Number(d.pecahanPenyebut || 4)));
      const barW = 240;
      const cellW = barW / den;
      return (
        <svg viewBox="0 0 320 130" className="w-full max-w-sm mx-auto h-auto" role="img" aria-label={spec.title}>
          {Array.from({ length: den }).map((_, i) => (
            <rect
              key={i}
              x={40 + i * cellW}
              y={34}
              width={cellW}
              height={46}
              fill={i < num ? '#0F2547' : '#FAF7F0'}
              stroke="#C89B3C"
              strokeWidth="2"
            />
          ))}
          <text x="160" y="106" textAnchor="middle" className="fill-[#0F2547] text-[14px] font-bold">
            Pecahan: {num}/{den} ({num} dari {den} bagian sama besar)
          </text>
        </svg>
      );
    }

    case 'diagram_batang': {
      const labels = spec.labels && spec.labels.length > 0 ? spec.labels : ['A', 'B', 'C', 'D'];
      const values = spec.values && spec.values.length > 0 ? spec.values : [10, 18, 14, 22];
      const maxVal = Math.max(...values, 10);
      const count = Math.min(labels.length, values.length, 6);
      const plotW = 250;
      const step = plotW / Math.max(1, count);
      const barW = Math.min(36, step * 0.56);

      return (
        <svg viewBox="0 0 340 205" className="w-full max-w-sm mx-auto h-auto" role="img" aria-label={spec.title}>
          <line x1="48" y1="24" x2="48" y2="160" stroke="#0F2547" strokeWidth="2" />
          <line x1="48" y1="160" x2="310" y2="160" stroke="#0F2547" strokeWidth="2" />
          {[0.25, 0.5, 0.75, 1].map((r) => {
            const y = 160 - r * 120;
            return (
              <g key={r}>
                <line x1="48" y1={y} x2="310" y2={y} stroke="#E5DEC9" strokeDasharray="3 3" />
                <text x="42" y={y + 4} textAnchor="end" className="fill-[#4A5568] text-[10px]">
                  {Math.round(maxVal * r)}
                </text>
              </g>
            );
          })}
          {Array.from({ length: count }).map((_, i) => {
            const val = values[i] || 0;
            const h = (val / maxVal) * 120;
            const cx = 56 + i * step + step / 2;
            const x = cx - barW / 2;
            const y = 160 - h;
            return (
              <g key={i}>
                <rect x={x} y={y} width={barW} height={h} rx="3" fill={CHART_PALETTE[i % CHART_PALETTE.length]} />
                <text x={cx} y={y - 5} textAnchor="middle" className="fill-[#0F2547] text-[10px] font-bold">
                  {val}{spec.unit ? ` ${spec.unit}` : ''}
                </text>
                <text x={cx} y="177" textAnchor="middle" className="fill-[#0F2547] text-[10px] font-medium">
                  {String(labels[i]).slice(0, 10)}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'diagram_garis': {
      const labels = spec.labels && spec.labels.length > 0 ? spec.labels : ['1', '2', '3', '4'];
      const values = spec.values && spec.values.length > 0 ? spec.values : [60, 75, 70, 88];
      const maxVal = Math.max(...values, 10);
      const count = Math.min(labels.length, values.length, 7);
      const coords = Array.from({ length: count }).map((_, i) => {
        const x = count === 1 ? 175 : 68 + (i / (count - 1)) * 224;
        const y = 158 - ((values[i] || 0) / maxVal) * 118;
        return { x, y, val: values[i] || 0, label: labels[i] };
      });
      const poly = coords.map((p) => `${p.x},${p.y}`).join(' ');

      return (
        <svg viewBox="0 0 340 200" className="w-full max-w-sm mx-auto h-auto" role="img" aria-label={spec.title}>
          <line x1="48" y1="24" x2="48" y2="158" stroke="#0F2547" strokeWidth="2" />
          <line x1="48" y1="158" x2="310" y2="158" stroke="#0F2547" strokeWidth="2" />
          <polyline fill="none" stroke="#0F2547" strokeWidth="2.5" points={poly} />
          {coords.map((pt, i) => (
            <g key={i}>
              <circle cx={pt.x} cy={pt.y} r="4.5" fill="#C89B3C" stroke="#0F2547" strokeWidth="1.5" />
              <text x={pt.x} y={pt.y - 9} textAnchor="middle" className="fill-[#0F2547] text-[10px] font-bold">
                {pt.val}
              </text>
              <text x={pt.x} y="176" textAnchor="middle" className="fill-[#4A5568] text-[10px]">
                {String(pt.label).slice(0, 9)}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    case 'diagram_lingkaran': {
      const labels = spec.labels && spec.labels.length > 0 ? spec.labels : ['A', 'B', 'C'];
      const values = spec.values && spec.values.length > 0 ? spec.values : [50, 30, 20];
      const count = Math.min(labels.length, values.length, 6);
      const sliced = values.slice(0, count);
      const total = sliced.reduce((s, v) => s + Math.max(0, v), 0) || 1;
      let startAngle = -Math.PI / 2;
      const cx = 92;
      const cy = 95;
      const radius = 64;

      return (
        <svg viewBox="0 0 340 190" className="w-full max-w-sm mx-auto h-auto" role="img" aria-label={spec.title}>
          {sliced.map((v, i) => {
            const angle = (Math.max(0, v) / total) * Math.PI * 2;
            const endAngle = startAngle + angle;
            const x1 = cx + radius * Math.cos(startAngle);
            const y1 = cy + radius * Math.sin(startAngle);
            const x2 = cx + radius * Math.cos(endAngle);
            const y2 = cy + radius * Math.sin(endAngle);
            const largeArc = angle > Math.PI ? 1 : 0;
            const pathD = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
            startAngle = endAngle;
            const pct = Math.round((v / total) * 100);
            return (
              <g key={i}>
                <path d={pathD} fill={CHART_PALETTE[i % CHART_PALETTE.length]} stroke="#FFFFFF" strokeWidth="2" />
                <rect x="176" y={36 + i * 24} width="12" height="12" rx="2" fill={CHART_PALETTE[i % CHART_PALETTE.length]} />
                <text x="195" y={46 + i * 24} className="fill-[#0F2547] text-[11px] font-medium">
                  {String(labels[i]).slice(0, 14)} ({pct}%)
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'grafik_koordinat': {
      const labels = spec.labels && spec.labels.length > 0 ? spec.labels : ['A', 'B', 'C'];
      const values = spec.values && spec.values.length > 0 ? spec.values : [2, 4, 6];
      const maxY = Math.max(...values, 6);
      const count = Math.min(labels.length, values.length, 5);
      const pts = Array.from({ length: count }).map((_, i) => ({
        x: 92 + i * 48,
        y: 150 - ((values[i] || 0) / maxY) * 110,
        label: labels[i],
      }));
      return (
        <svg viewBox="0 0 320 190" className="w-full max-w-xs mx-auto h-auto" role="img" aria-label={spec.title}>
          <line x1="56" y1="22" x2="56" y2="165" stroke="#0F2547" strokeWidth="2" />
          <line x1="40" y1="150" x2="292" y2="150" stroke="#0F2547" strokeWidth="2" />
          <text x="46" y="164" className="fill-[#4A5568] text-[11px] font-bold">
            O
          </text>
          <text x="296" y="154" className="fill-[#0F2547] text-[11px] font-bold">
            X
          </text>
          <text x="52" y="16" className="fill-[#0F2547] text-[11px] font-bold">
            Y
          </text>
          <polyline
            fill="none"
            stroke="#C89B3C"
            strokeWidth="2.4"
            points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
          />
          {pts.map((p, i) => (
            <g key={i}>
              <line x1={p.x} y1={p.y} x2={p.x} y2="150" stroke="#E5DEC9" strokeDasharray="3 3" />
              <circle cx={p.x} cy={p.y} r="4.5" fill="#0F2547" />
              <text x={p.x + 6} y={p.y - 6} className="fill-[#0F2547] text-[10px] font-bold">
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    default:
      return null;
  }
}

export function AcademicDiagramRenderer({
  spec,
  compact = false,
}: {
  spec: VisualDiagramSpec | null;
  compact?: boolean;
}) {
  if (!spec || spec.kind === 'none') return null;

  return (
    <figure
      className={`rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      } space-y-2.5`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <figcaption className="text-xs font-bold text-[#0F2547]">{spec.title}</figcaption>
        {spec.subtitle && <span className="text-[11px] font-mono-nums text-[#9A7220]">{spec.subtitle}</span>}
      </div>
      <div className="rounded-lg bg-white border border-[#E5DEC9]/70 p-2.5">
        {renderSvgContent(spec)}
      </div>
    </figure>
  );
}
