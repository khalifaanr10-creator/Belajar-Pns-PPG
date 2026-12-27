import React, { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  Sparkles,
  Grid,
  SlidersHorizontal,
} from 'lucide-react';
import { MathFormulaBlock, MathText } from './MathText';

interface InteractiveMathAnimationProps {
  gradeLevel: string;
  chapterNumber: number;
  chapterTitle: string;
  formulas?: string;
}

type AnimationKind =
  | 'bilangan_cacah'
  | 'pecahan'
  | 'pola_barisan'
  | 'matriks'
  | 'geometri_trig_vektor'
  | 'fungsi_kalkulus';

function detectAnimationKind(gradeLevel: string, chapterNumber: number, chapterTitle: string): AnimationKind {
  const t = chapterTitle.toLowerCase();
  const g = gradeLevel.toLowerCase();
  if (t.includes('cacah') || t.includes('nilai tempat') || (g.includes('kelas 4') && chapterNumber === 1)) {
    return 'bilangan_cacah';
  }
  if (
    t.includes('pecahan') ||
    t.includes('desimal') ||
    t.includes('persen') ||
    t.includes('rasio') ||
    t.includes('perbandingan')
  ) {
    return 'pecahan';
  }
  if (
    t.includes('pola') ||
    t.includes('barisan') ||
    t.includes('deret') ||
    t.includes('kpk') ||
    t.includes('fpb') ||
    t.includes('kelipatan') ||
    t.includes('faktor')
  ) {
    return 'pola_barisan';
  }
  if (t.includes('matriks') || t.includes('determinan')) {
    return 'matriks';
  }
  if (
    t.includes('bangun') ||
    t.includes('geometri') ||
    t.includes('lingkaran') ||
    t.includes('segitiga') ||
    t.includes('trigonometri') ||
    t.includes('vektor') ||
    t.includes('pythagoras') ||
    t.includes('sudut') ||
    t.includes('luas') ||
    t.includes('volume') ||
    t.includes('kubus') ||
    t.includes('balok') ||
    t.includes('transformasi')
  ) {
    return 'geometri_trig_vektor';
  }
  return 'fungsi_kalkulus';
}

/* ------------------------------------------------------------------ */
/* 1. BILANGAN CACAH (Kelas 4 SD Bab 1)                               */
/*    Tab A: Blok Nilai Tempat (Ribuan, Ratusan, Puluhan, Satuan)     */
/*    Tab B: Garis Bilangan Loncat (Penjumlahan / Pengurangan)        */
/* ------------------------------------------------------------------ */
const BilanganCacahAnimator: React.FC = () => {
  const [tab, setTab] = useState<'nilai_tempat' | 'garis_bilangan'>('nilai_tempat');

  // Nilai tempat state
  const [ribuan, setRibuan] = useState(2);
  const [ratusan, setRatusan] = useState(3);
  const [puluhan, setPuluhan] = useState(4);
  const [satuan, setSatuan] = useState(5);

  const totalNumber = ribuan * 1000 + ratusan * 100 + puluhan * 10 + satuan;

  // Garis bilangan state
  const [startVal, setStartVal] = useState(20);
  const [jumpStep, setJumpStep] = useState(15);
  const [jumpCount, setJumpCount] = useState(4);
  const [op, setOp] = useState<'tambah' | 'kurang'>('tambah');
  const [activeJump, setActiveJump] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    if (activeJump >= jumpCount) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setActiveJump((prev) => Math.min(jumpCount, prev + 1));
    }, 650);
    return () => window.clearTimeout(timer);
  }, [isPlaying, activeJump, jumpCount]);

  const currentVal = op === 'tambah' ? startVal + activeJump * jumpStep : startVal - activeJump * jumpStep;
  const finalVal = op === 'tambah' ? startVal + jumpCount * jumpStep : startVal - jumpCount * jumpStep;
  const minLine = Math.min(0, startVal, finalVal) - 5;
  const maxLine = Math.max(100, startVal, finalVal) + 5;
  const toX = (v: number) => 36 + ((v - minLine) / Math.max(1, maxLine - minLine)) * 528;

  const arcPaths = useMemo(() => {
    const arr: Array<{ x1: number; x2: number; valFrom: number; valTo: number; idx: number }> = [];
    for (let i = 0; i < activeJump; i++) {
      const from = op === 'tambah' ? startVal + i * jumpStep : startVal - i * jumpStep;
      const to = op === 'tambah' ? from + jumpStep : from - jumpStep;
      arr.push({ x1: toX(from), x2: toX(to), valFrom: from, valTo: to, idx: i + 1 });
    }
    return arr;
  }, [activeJump, op, startVal, jumpStep, minLine, maxLine]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 border-b border-[#E5DEC9] pb-2">
        <button
          type="button"
          onClick={() => setTab('nilai_tempat')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            tab === 'nilai_tempat'
              ? 'bg-[#0F2547] text-white'
              : 'bg-[#FAF7F0] text-[#4A5568] border border-[#E5DEC9] hover:text-[#0F2547]'
          }`}
        >
          Blok Nilai Tempat
        </button>
        <button
          type="button"
          onClick={() => {
            setTab('garis_bilangan');
            setActiveJump(0);
            setIsPlaying(false);
          }}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            tab === 'garis_bilangan'
              ? 'bg-[#0F2547] text-white'
              : 'bg-[#FAF7F0] text-[#4A5568] border border-[#E5DEC9] hover:text-[#0F2547]'
          }`}
        >
          Garis Bilangan Loncat
        </button>
      </div>

      {tab === 'nilai_tempat' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Visual Stage */}
          <div className="lg:col-span-7 rounded-xl border border-[#E5DEC9] bg-white p-4 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Representasi Balok Basis-10
              </div>
              <div className="font-mono-nums text-2xl font-bold text-[#0F2547]">
                {totalNumber.toLocaleString('id-ID')}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* Ribuan */}
              <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-2.5 flex flex-col items-center gap-2">
                <span className="text-[11px] font-semibold text-[#0F2547]">Ribuan ({ribuan})</span>
                <div className="flex flex-wrap justify-center gap-1 min-h-[76px] items-end">
                  {Array.from({ length: ribuan }).map((_, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-sm bg-[#0F2547] border border-[#1A365D] shadow-sm transition-transform"
                      title="1.000"
                    />
                  ))}
                  {ribuan === 0 && <span className="text-[11px] text-[#94A3B8]">0 balok</span>}
                </div>
                <span className="font-mono-nums text-xs font-bold text-[#0F2547]">
                  {(ribuan * 1000).toLocaleString('id-ID')}
                </span>
              </div>

              {/* Ratusan */}
              <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-2.5 flex flex-col items-center gap-2">
                <span className="text-[11px] font-semibold text-[#9A7220]">Ratusan ({ratusan})</span>
                <div className="flex flex-wrap justify-center gap-1 min-h-[76px] items-end">
                  {Array.from({ length: ratusan }).map((_, i) => (
                    <div
                      key={i}
                      className="w-5 h-5 rounded-sm bg-[#C89B3C] border border-[#9A7220] transition-transform"
                      title="100"
                    />
                  ))}
                  {ratusan === 0 && <span className="text-[11px] text-[#94A3B8]">0 lempeng</span>}
                </div>
                <span className="font-mono-nums text-xs font-bold text-[#9A7220]">
                  {(ratusan * 100).toLocaleString('id-ID')}
                </span>
              </div>

              {/* Puluhan */}
              <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-2.5 flex flex-col items-center gap-2">
                <span className="text-[11px] font-semibold text-[#15803D]">Puluhan ({puluhan})</span>
                <div className="flex flex-wrap justify-center gap-1 min-h-[76px] items-end">
                  {Array.from({ length: puluhan }).map((_, i) => (
                    <div
                      key={i}
                      className="w-2 h-8 rounded-sm bg-[#15803D] transition-transform"
                      title="10"
                    />
                  ))}
                  {puluhan === 0 && <span className="text-[11px] text-[#94A3B8]">0 batang</span>}
                </div>
                <span className="font-mono-nums text-xs font-bold text-[#15803D]">
                  {(puluhan * 10).toLocaleString('id-ID')}
                </span>
              </div>

              {/* Satuan */}
              <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-2.5 flex flex-col items-center gap-2">
                <span className="text-[11px] font-semibold text-[#D97706]">Satuan ({satuan})</span>
                <div className="flex flex-wrap justify-center gap-1 min-h-[76px] items-end content-end">
                  {Array.from({ length: satuan }).map((_, i) => (
                    <div
                      key={i}
                      className="w-2.5 h-2.5 rounded-sm bg-[#D97706] transition-transform"
                      title="1"
                    />
                  ))}
                  {satuan === 0 && <span className="text-[11px] text-[#94A3B8]">0 kubus</span>}
                </div>
                <span className="font-mono-nums text-xs font-bold text-[#D97706]">
                  {satuan}
                </span>
              </div>
            </div>

            <MathFormulaBlock
              text={`${totalNumber.toLocaleString('id-ID')} = ${ribuan} \\times 1000 + ${ratusan} \\times 100 + ${puluhan} \\times 10 + ${satuan}`}
            />
          </div>

          {/* Controls */}
          <div className="lg:col-span-5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-4 space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F2547]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#9A7220]" />
              Atur Nilai Setiap Digit
            </div>

            {[
              { label: 'Ribuan', value: ribuan, set: setRibuan, unit: '× 1.000', color: 'accent-[#0F2547]' },
              { label: 'Ratusan', value: ratusan, set: setRatusan, unit: '× 100', color: 'accent-[#9A7220]' },
              { label: 'Puluhan', value: puluhan, set: setPuluhan, unit: '× 10', color: 'accent-[#15803D]' },
              { label: 'Satuan', value: satuan, set: setSatuan, unit: '× 1', color: 'accent-[#D97706]' },
            ].map((item) => (
              <label key={item.label} className="block space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#0F2547]">{item.label}</span>
                  <span className="font-mono-nums text-[#4A5568]">
                    {item.value} ({item.unit})
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={9}
                  step={1}
                  value={item.value}
                  onChange={(e) => item.set(Number(e.target.value))}
                  className={`w-full cursor-pointer ${item.color}`}
                />
              </label>
            ))}

            <button
              type="button"
              onClick={() => {
                setRibuan(1 + Math.floor(Math.random() * 8));
                setRatusan(Math.floor(Math.random() * 10));
                setPuluhan(Math.floor(Math.random() * 10));
                setSatuan(Math.floor(Math.random() * 10));
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-xs font-semibold text-[#0F2547] hover:bg-[#F3EDE0] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#9A7220]" />
              Acak Bilangan Baru
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-8 rounded-xl border border-[#E5DEC9] bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Simulasi Loncatan Garis Bilangan
              </div>
              <div className="font-mono-nums text-xs text-[#0F2547]">
                Posisi saat ini: <strong>{currentVal}</strong> · Target: <strong>{finalVal}</strong>
              </div>
            </div>

            <svg viewBox="0 0 600 150" className="w-full h-auto" role="img" aria-label="Garis bilangan loncat interaktif">
              {/* Baseline */}
              <line x1="24" y1="108" x2="576" y2="108" stroke="#0F2547" strokeWidth="2.5" />
              <polygon points="576,108 566,103 566,113" fill="#0F2547" />
              <polygon points="24,108 34,103 34,113" fill="#0F2547" />

              {/* Ticks */}
              {Array.from({ length: 6 }).map((_, idx) => {
                const v = Math.round(minLine + ((maxLine - minLine) * idx) / 5);
                const x = toX(v);
                return (
                  <g key={idx}>
                    <line x1={x} y1="102" x2={x} y2="114" stroke="#64748B" strokeWidth="1.5" />
                    <text x={x} y="132" textAnchor="middle" fontSize="11" fill="#4A5568" className="font-mono-nums">
                      {v}
                    </text>
                  </g>
                );
              })}

              {/* Jump Arcs */}
              {arcPaths.map((arc) => {
                const midX = (arc.x1 + arc.x2) / 2;
                const height = Math.min(62, Math.max(28, Math.abs(arc.x2 - arc.x1) * 0.65));
                const color = op === 'tambah' ? '#15803D' : '#DC2626';
                return (
                  <g key={arc.idx}>
                    <path
                      d={`M ${arc.x1} 104 Q ${midX} ${104 - height} ${arc.x2} 104`}
                      fill="none"
                      stroke={color}
                      strokeWidth="2.4"
                      strokeDasharray={arc.idx === activeJump ? 'none' : '4 3'}
                    />
                    <text
                      x={midX}
                      y={104 - height / 2 - 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill={color}
                    >
                      {op === 'tambah' ? `+${jumpStep}` : `−${jumpStep}`}
                    </text>
                  </g>
                );
              })}

              {/* Start dot */}
              <circle cx={toX(startVal)} cy="108" r="5" fill="#9A7220" />
              <text x={toX(startVal)} y="146" textAnchor="middle" fontSize="10" fontWeight="600" fill="#9A7220">
                Mulai ({startVal})
              </text>

              {/* Current dot */}
              <circle
                cx={toX(currentVal)}
                cy="108"
                r="7.5"
                fill={op === 'tambah' ? '#15803D' : '#DC2626'}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </svg>

            <MathFormulaBlock
              text={`${startVal} ${op === 'tambah' ? '+' : '-'} (${jumpCount} \\times ${jumpStep}) = ${finalVal}`}
            />

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  if (activeJump >= jumpCount) setActiveJump(0);
                  setIsPlaying((p) => !p);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] text-white px-3.5 py-2 text-xs font-semibold hover:bg-[#1A365D] transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Jeda' : 'Putar Loncatan'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveJump((prev) => Math.min(jumpCount, prev + 1));
                }}
                disabled={activeJump >= jumpCount}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-xs font-semibold text-[#0F2547] hover:bg-[#F3EDE0] disabled:opacity-45 cursor-pointer"
              >
                <StepForward className="w-3.5 h-3.5" />
                Langkah +1
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveJump(0);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-xs font-semibold text-[#4A5568] hover:bg-[#F3EDE0] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-4 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#0F2547]">
              Kontrol Operasi
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setOp('tambah');
                  setActiveJump(0);
                  setIsPlaying(false);
                }}
                className={`py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                  op === 'tambah'
                    ? 'bg-[#15803D] text-white border-[#15803D]'
                    : 'bg-white text-[#4A5568] border-[#E5DEC9]'
                }`}
              >
                Penjumlahan (+)
              </button>
              <button
                type="button"
                onClick={() => {
                  setOp('kurang');
                  setActiveJump(0);
                  setIsPlaying(false);
                }}
                className={`py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                  op === 'kurang'
                    ? 'bg-[#DC2626] text-white border-[#DC2626]'
                    : 'bg-white text-[#4A5568] border-[#E5DEC9]'
                }`}
              >
                Pengurangan (−)
              </button>
            </div>

            <label className="block space-y-1">
              <div className="flex justify-between text-xs">
                <span>Bilangan awal</span>
                <span className="font-mono-nums font-semibold">{startVal}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={startVal}
                onChange={(e) => {
                  setStartVal(Number(e.target.value));
                  setActiveJump(0);
                  setIsPlaying(false);
                }}
                className="w-full accent-[#0F2547] cursor-pointer"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between text-xs">
                <span>Besar tiap loncatan</span>
                <span className="font-mono-nums font-semibold">{jumpStep} satuan</span>
              </div>
              <input
                type="range"
                min={5}
                max={25}
                step={5}
                value={jumpStep}
                onChange={(e) => {
                  setJumpStep(Number(e.target.value));
                  setActiveJump(0);
                  setIsPlaying(false);
                }}
                className="w-full accent-[#9A7220] cursor-pointer"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between text-xs">
                <span>Banyak loncatan</span>
                <span className="font-mono-nums font-semibold">{jumpCount} kali</span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                step={1}
                value={jumpCount}
                onChange={(e) => {
                  setJumpCount(Number(e.target.value));
                  setActiveJump(0);
                  setIsPlaying(false);
                }}
                className="w-full accent-[#15803D] cursor-pointer"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 2. PECAHAN, DESIMAL, PERSEN                                        */
/* ------------------------------------------------------------------ */
const PecahanAnimator: React.FC = () => {
  const [penyebut, setPenyebut] = useState(4);
  const [pembilang, setPembilang] = useState(3);

  const safeNum = Math.min(pembilang, penyebut * 2);
  const decimalVal = safeNum / penyebut;
  const percentVal = decimalVal * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      <div className="lg:col-span-7 rounded-xl border border-[#E5DEC9] bg-white p-4 space-y-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
          Visualisasi Pita & Lingkaran Pecahan
        </div>

        {/* Fraction Bar */}
        <div className="flex w-full h-11 rounded-lg overflow-hidden border border-[#0F2547]">
          {Array.from({ length: penyebut }).map((_, idx) => {
            const filled = idx < Math.min(safeNum, penyebut);
            return (
              <div
                key={idx}
                className={`flex-1 flex items-center justify-center text-xs font-mono-nums font-semibold border-r last:border-r-0 border-[#0F2547]/40 transition-colors ${
                  filled ? 'bg-[#C89B3C] text-[#0F2547]' : 'bg-[#FAF7F0] text-[#94A3B8]'
                }`}
              >
                {filled ? `1/${penyebut}` : ''}
              </div>
            );
          })}
        </div>

        {/* Circle + Equivalent Equation */}
        <div className="flex flex-wrap items-center justify-center gap-6 py-1">
          <svg viewBox="0 0 120 120" className="w-28 h-28" role="img" aria-label="Diagram lingkaran pecahan">
            {Array.from({ length: penyebut }).map((_, idx) => {
              const startAngle = (idx * 2 * Math.PI) / penyebut - Math.PI / 2;
              const endAngle = ((idx + 1) * 2 * Math.PI) / penyebut - Math.PI / 2;
              const x1 = 60 + 50 * Math.cos(startAngle);
              const y1 = 60 + 50 * Math.sin(startAngle);
              const x2 = 60 + 50 * Math.cos(endAngle);
              const y2 = 60 + 50 * Math.sin(endAngle);
              const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
              const filled = idx < Math.min(safeNum, penyebut);
              return (
                <path
                  key={idx}
                  d={`M 60 60 L ${x1} ${y1} A 50 50 0 ${largeArc} 1 ${x2} ${y2} Z`}
                  fill={filled ? '#0F2547' : '#F3EDE0'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              );
            })}
          </svg>
          <div className="flex-1 min-w-[180px]">
            <MathFormulaBlock
              text={`\\frac{${safeNum}}{${penyebut}} = ${decimalVal.toFixed(2).replace('.', ',')} = ${percentVal.toFixed(1).replace('.', ',')}\\%`}
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-4 space-y-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#0F2547]">
          Ubah Pembilang & Penyebut
        </div>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs">
            <span>Pembilang (bagian diarsir)</span>
            <span className="font-mono-nums font-bold">{safeNum} bagian</span>
          </div>
          <input
            type="range"
            min={0}
            max={penyebut}
            step={1}
            value={Math.min(safeNum, penyebut)}
            onChange={(e) => setPembilang(Number(e.target.value))}
            className="w-full accent-[#C89B3C] cursor-pointer"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs">
            <span>Penyebut (total bagian sama besar)</span>
            <span className="font-mono-nums font-bold">{penyebut} bagian</span>
          </div>
          <input
            type="range"
            min={2}
            max={12}
            step={1}
            value={penyebut}
            onChange={(e) => {
              const nextDen = Number(e.target.value);
              setPenyebut(nextDen);
              if (pembilang > nextDen) setPembilang(nextDen);
            }}
            className="w-full accent-[#0F2547] cursor-pointer"
          />
        </label>
        <p className="text-xs text-[#4A5568] leading-relaxed">
          <MathText
            text={`Nilai pecahan senilai dengan (${safeNum * 2})/(${penyebut * 2}) atau (${safeNum * 3})/(${penyebut * 3}).`}
          />
        </p>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 3. POLA BILANGAN / BARISAN / DERET                                 */
/* ------------------------------------------------------------------ */
const PolaBarisanAnimator: React.FC = () => {
  const [a1, setA1] = useState(3);
  const [beda, setBeda] = useState(4);
  const [mode, setMode] = useState<'aritmetika' | 'geometri'>('aritmetika');
  const [visibleSteps, setVisibleSteps] = useState(5);
  const [playing, setPlaying] = useState(false);

  const maxTerms = 6;
  useEffect(() => {
    if (!playing) return;
    if (visibleSteps >= maxTerms) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setVisibleSteps((v) => Math.min(maxTerms, v + 1)), 550);
    return () => window.clearTimeout(id);
  }, [playing, visibleSteps]);

  const terms = useMemo(
    () =>
      Array.from({ length: visibleSteps }).map((_, i) =>
        mode === 'aritmetika' ? a1 + i * beda : a1 * Math.pow(Math.min(beda, 3), i)
      ),
    [a1, beda, mode, visibleSteps]
  );

  const rSafe = Math.min(beda, 3);
  const formula =
    mode === 'aritmetika'
      ? `U_n = ${a1} + (n - 1) \\cdot ${beda}`
      : `U_n = ${a1} \\cdot ${rSafe}^{n-1}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      <div className="lg:col-span-8 rounded-xl border border-[#E5DEC9] bg-white p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            Animasi Lompatan Suku Barisan
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMode('aritmetika');
                setVisibleSteps(1);
                setPlaying(true);
              }}
              className={`px-2.5 py-1 text-xs font-semibold rounded border cursor-pointer ${
                mode === 'aritmetika'
                  ? 'bg-[#0F2547] text-white border-[#0F2547]'
                  : 'bg-white text-[#4A5568] border-[#E5DEC9]'
              }`}
            >
              Aritmetika (+b)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('geometri');
                setVisibleSteps(1);
                setPlaying(true);
              }}
              className={`px-2.5 py-1 text-xs font-semibold rounded border cursor-pointer ${
                mode === 'geometri'
                  ? 'bg-[#0F2547] text-white border-[#0F2547]'
                  : 'bg-white text-[#4A5568] border-[#E5DEC9]'
              }`}
            >
              Geometri (×r)
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-2 min-h-[84px]">
          {terms.map((val, i) => (
            <React.Fragment key={i}>
              <div className="flex flex-col items-center gap-1">
                <span className="text-[10px] font-semibold text-[#64748B]">U{i + 1}</span>
                <div className="min-w-[52px] px-2.5 py-2.5 rounded-lg border border-[#0F2547]/20 bg-[#FAF7F0] text-center font-mono-nums text-sm font-bold text-[#0F2547]">
                  {val.toLocaleString('id-ID')}
                </div>
              </div>
              {i < terms.length - 1 && (
                <div className="pb-3 text-[11px] font-semibold text-[#15803D] font-mono-nums">
                  {mode === 'aritmetika' ? `+${beda}` : `×${rSafe}`} →
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <MathFormulaBlock text={formula} />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              if (visibleSteps >= maxTerms) setVisibleSteps(1);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] text-white px-3.5 py-2 text-xs font-semibold hover:bg-[#1A365D] cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Jeda' : 'Putar Pola'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setVisibleSteps((v) => Math.min(maxTerms, v + 1));
            }}
            disabled={visibleSteps >= maxTerms}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-xs font-semibold text-[#0F2547] disabled:opacity-45 cursor-pointer"
          >
            <StepForward className="w-3.5 h-3.5" />
            Suku Berikutnya
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setVisibleSteps(1);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-xs font-semibold text-[#4A5568] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="lg:col-span-4 rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-4 space-y-3.5">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#0F2547]">
          Parameter Barisan
        </div>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs">
            <span>Suku pertama (a)</span>
            <span className="font-mono-nums font-semibold">{a1}</span>
          </div>
          <input
            type="range"
            min={1}
            max={12}
            step={1}
            value={a1}
            onChange={(e) => setA1(Number(e.target.value))}
            className="w-full accent-[#0F2547] cursor-pointer"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs">
            <span>{mode === 'aritmetika' ? 'Beda (b)' : 'Rasio (r)'}</span>
            <span className="font-mono-nums font-semibold">
              {mode === 'aritmetika' ? `${beda}` : `${rSafe}`}
            </span>
          </div>
          <input
            type="range"
            min={mode === 'aritmetika' ? 1 : 2}
            max={mode === 'aritmetika' ? 10 : 3}
            step={1}
            value={mode === 'aritmetika' ? beda : rSafe}
            onChange={(e) => setBeda(Number(e.target.value))}
            className="w-full accent-[#15803D] cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 4. MATRIKS 2×2 & DETERMINAN                                        */
/* ------------------------------------------------------------------ */
const MatriksAnimator: React.FC = () => {
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const [c, setC] = useState(1);
  const [d, setD] = useState(4);

  const det = a * d - b * c;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      <div className="lg:col-span-7 rounded-xl border border-[#E5DEC9] bg-white p-4 flex flex-col justify-center gap-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
          Matriks 2×2 & Determinan Real-Time
        </div>
        <MathFormulaBlock text={`A = \\begin{bmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{bmatrix}`} />
        <MathFormulaBlock
          text={`\\det(A) = (${a})(${d}) - (${b})(${c}) = ${a * d} - (${b * c}) = ${det}`}
        />
        <p className="text-xs text-[#4A5568]">
          Status invers:{' '}
          <strong className={det !== 0 ? 'text-[#15803D]' : 'text-[#DC2626]'}>
            {det !== 0
              ? 'Nonsingular (memiliki matriks invers A⁻¹)'
              : 'Singular (det(A) = 0, tidak memiliki invers)'}
          </strong>
        </p>
      </div>

      <div className="lg:col-span-5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-4 space-y-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F2547]">
          <Grid className="w-3.5 h-3.5 text-[#9A7220]" />
          Ubah Elemen Matriks
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'a₁₁', value: a, set: setA },
            { label: 'a₁₂', value: b, set: setB },
            { label: 'a₂₁', value: c, set: setC },
            { label: 'a₂₂', value: d, set: setD },
          ].map((cell) => (
            <label key={cell.label} className="block rounded-lg border border-[#E5DEC9] bg-white p-2.5 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-[#0F2547]">{cell.label}</span>
                <span className="font-mono-nums font-bold text-[#9A7220]">{cell.value}</span>
              </div>
              <input
                type="range"
                min={-6}
                max={6}
                step={1}
                value={cell.value}
                onChange={(e) => cell.set(Number(e.target.value))}
                className="w-full accent-[#0F2547] cursor-pointer"
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 5. GEOMETRI / TRIGONOMETRI / VEKTOR (Lingkaran Satuan Interaktif)  */
/* ------------------------------------------------------------------ */
const GeometriTrigAnimator: React.FC = () => {
  const [angleDeg, setAngleDeg] = useState(45);
  const [radius, setRadius] = useState(5);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setAngleDeg((deg) => (deg + 5) % 360);
    }, 80);
    return () => window.clearInterval(id);
  }, [playing]);

  const rad = (angleDeg * Math.PI) / 180;
  const cx = 130;
  const cy = 115;
  const pxScale = 14;
  const px = cx + radius * pxScale * Math.cos(rad);
  const py = cy - radius * pxScale * Math.sin(rad);
  const xVal = radius * Math.cos(rad);
  const yVal = radius * Math.sin(rad);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      <div className="lg:col-span-7 rounded-xl border border-[#E5DEC9] bg-white p-4 flex flex-col items-center gap-3">
        <div className="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#64748B]">
          <span>Diagram Sudut, Vektor & Lingkaran</span>
          <span className="font-mono-nums text-[#0F2547]">θ = {angleDeg}°</span>
        </div>
        <svg viewBox="0 0 260 230" className="w-full max-w-[260px] h-auto" role="img" aria-label="Lingkaran sudut dan vektor">
          {/* Axes */}
          <line x1="16" y1={cy} x2="244" y2={cy} stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1={cx} y1="16" x2={cx} y2="214" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Circle */}
          <circle cx={cx} cy={cy} r={radius * pxScale} fill="none" stroke="#E5DEC9" strokeWidth="2" />
          {/* Right triangle projections */}
          <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#15803D" strokeWidth="2.5" />
          <line x1={px} y1={cy} x2={px} y2={py} stroke="#D97706" strokeWidth="2.5" strokeDasharray="4 2" />
          {/* Vector / Radius */}
          <line x1={cx} y1={cy} x2={px} y2={py} stroke="#0F2547" strokeWidth="3" />
          <circle cx={px} cy={py} r="5.5" fill="#C89B3C" stroke="#0F2547" strokeWidth="1.5" />
          <text x={(cx + px) / 2} y={cy + 14} textAnchor="middle" fontSize="10" fill="#15803D" fontWeight="600">
            x = {xVal.toFixed(1)}
          </text>
          <text x={px + (xVal >= 0 ? 18 : -22)} y={(cy + py) / 2} textAnchor="middle" fontSize="10" fill="#D97706" fontWeight="600">
            y = {yVal.toFixed(1)}
          </text>
        </svg>
        <div className="w-full">
          <MathFormulaBlock
            text={`\\vec{v} = \\langle ${xVal.toFixed(2)},\\, ${yVal.toFixed(2)} \\rangle \\quad \\sin(${angleDeg}^\\circ) = ${Math.sin(rad).toFixed(2)},\\; \\cos(${angleDeg}^\\circ) = ${Math.cos(rad).toFixed(2)}`}
          />
        </div>
      </div>

      <div className="lg:col-span-5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-4 space-y-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#0F2547]">
          Kontrol Sudut & Jari-Jari
        </div>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs">
            <span>Sudut (θ)</span>
            <span className="font-mono-nums font-bold">{angleDeg}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={355}
            step={5}
            value={angleDeg}
            onChange={(e) => setAngleDeg(Number(e.target.value))}
            className="w-full accent-[#0F2547] cursor-pointer"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs">
            <span>Panjang / Jari-jari (r)</span>
            <span className="font-mono-nums font-bold">{radius} satuan</span>
          </div>
          <input
            type="range"
            min={2}
            max={6}
            step={0.5}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-[#C89B3C] cursor-pointer"
          />
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F2547] text-white px-3 py-2 text-xs font-semibold cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Jeda Putaran' : 'Putar Sudut'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setAngleDeg(45);
              setRadius(5);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-xs font-semibold text-[#4A5568] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 6. FUNGSI / ALJABAR / KALKULUS                                     */
/* ------------------------------------------------------------------ */
const FungsiKalkulusAnimator: React.FC = () => {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [c, setC] = useState(-1);

  const width = 320;
  const height = 190;
  const ox = width / 2;
  const oy = height / 2 + 12;
  const sx = 24;
  const sy = 16;

  const pathD = useMemo(() => {
    const pts: string[] = [];
    for (let x = -5; x <= 5; x += 0.2) {
      const y = a * 0.4 * x * x + b * x + c;
      const svgX = ox + x * sx;
      const svgY = oy - y * sy;
      if (svgY < -20 || svgY > height + 20) continue;
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${svgX.toFixed(1)} ${svgY.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [a, b, c]);

  const vertexX = a !== 0 ? -b / (2 * (a * 0.4)) : 0;
  const vertexY = a * 0.4 * vertexX * vertexX + b * vertexX + c;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      <div className="lg:col-span-7 rounded-xl border border-[#E5DEC9] bg-white p-4 space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
          Eksplorasi Kurva Fungsi Kuadrat & Pergeseran
        </div>
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Grafik fungsi kuadrat interaktif">
          <line x1="12" y1={oy} x2={width - 12} y2={oy} stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1={ox} y1="10" x2={ox} y2={height - 10} stroke="#CBD5E1" strokeWidth="1.5" />
          {pathD && <path d={pathD} fill="none" stroke="#0F2547" strokeWidth="2.5" />}
          {a !== 0 && oy - vertexY * sy > 0 && oy - vertexY * sy < height && (
            <circle cx={ox + vertexX * sx} cy={oy - vertexY * sy} r="5" fill="#C89B3C" stroke="#0F2547" strokeWidth="1.5" />
          )}
        </svg>
        <MathFormulaBlock
          text={`f(x) = ${(a * 0.4).toFixed(1)}x^2 ${b >= 0 ? '+' : '-'} ${Math.abs(b)}x ${c >= 0 ? '+' : '-'} ${Math.abs(c)}`}
        />
      </div>

      <div className="lg:col-span-5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-4 space-y-3.5">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#0F2547]">
          Geser Koefisien Kurva
        </div>
        {[
          { label: 'Kelengkungan (a)', value: a, set: setA, min: -3, max: 3, step: 0.5 },
          { label: 'Kemiringan (b)', value: b, set: setB, min: -4, max: 4, step: 1 },
          { label: 'Konstanta (c)', value: c, set: setC, min: -4, max: 4, step: 1 },
        ].map((ctrl) => (
          <label key={ctrl.label} className="block space-y-1">
            <div className="flex justify-between text-xs">
              <span>{ctrl.label}</span>
              <span className="font-mono-nums font-bold">{ctrl.value}</span>
            </div>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={ctrl.step}
              value={ctrl.value}
              onChange={(e) => ctrl.set(Number(e.target.value))}
              className="w-full accent-[#0F2547] cursor-pointer"
            />
          </label>
        ))}
        <p className="text-xs text-[#4A5568]">
          Titik puncak:{' '}
          <span className="font-mono-nums font-semibold text-[#0F2547]">
            ({vertexX.toFixed(1)}, {vertexY.toFixed(1)})
          </span>
        </p>
      </div>
    </div>
  );
};

export const InteractiveMathAnimation: React.FC<InteractiveMathAnimationProps> = ({
  gradeLevel,
  chapterNumber,
  chapterTitle,
}) => {
  const kind = detectAnimationKind(gradeLevel, chapterNumber, chapterTitle);

  const labelMap: Record<AnimationKind, string> = {
    bilangan_cacah: 'Animasi Interaktif: Bilangan Cacah',
    pecahan: 'Animasi Interaktif: Pecahan & Rasio',
    pola_barisan: 'Animasi Interaktif: Pola Bilangan & Barisan',
    matriks: 'Animasi Interaktif: Matriks 2×2 & Determinan',
    geometri_trig_vektor: 'Animasi Interaktif: Sudut, Vektor & Geometri',
    fungsi_kalkulus: 'Animasi Interaktif: Grafik Fungsi & Kurva',
  };

  return (
    <section className="rounded-xl border border-[#E5DEC9] bg-[#F3EDE0]/60 p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[#0F2547]">
          <Sparkles className="w-4 h-4 text-[#9A7220]" />
          <h4 className="font-semibold text-sm">{labelMap[kind]}</h4>
        </div>
        <span className="text-[11px] font-medium text-[#64748B]">
          Geser pengatur untuk melihat perubahan rumus & visual secara langsung
        </span>
      </div>

      {kind === 'bilangan_cacah' && <BilanganCacahAnimator />}
      {kind === 'pecahan' && <PecahanAnimator />}
      {kind === 'pola_barisan' && <PolaBarisanAnimator />}
      {kind === 'matriks' && <MatriksAnimator />}
      {kind === 'geometri_trig_vektor' && <GeometriTrigAnimator />}
      {kind === 'fungsi_kalkulus' && <FungsiKalkulusAnimator />}
    </section>
  );
};
