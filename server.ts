import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

interface ExtractBookRequestBody {
  fileName?: string;
  base64Data?: string;
  title?: string;
  category?: string;
  author?: string;
  publisher?: string;
  publishYear?: string;
  questionCount?: number;
}

interface GenerateChapterQuestionsBody {
  bookTitle?: string;
  category?: string;
  gradeLevel?: string;
  chapterNumber?: number;
  chapterTitle?: string;
  summary?: string;
  definitions?: string;
  formulas?: string;
  examples?: string;
  subPackageIndex?: number;
  count?: number;
}

interface EnrichChapterBody {
  bookTitle?: string;
  category?: string;
  chapterTitle?: string;
  summary?: string;
  formulas?: string;
  examples?: string;
}

interface RemedialVariantBody {
  category?: string;
  chapterTitle?: string;
  bloomLevel?: string;
  originalPrompt?: string;
  originalCorrectAnswer?: string;
  userWrongAnswer?: string;
  attemptNumber?: number;
  previousPrompts?: string[];
}

const DIAGRAM_KINDS = [
  'none',
  'persegi',
  'persegi_panjang',
  'segitiga',
  'lingkaran',
  'jajargenjang',
  'trapesium',
  'belah_ketupat',
  'kubus',
  'balok',
  'tabung',
  'kerucut',
  'limas',
  'prisma_segitiga',
  'bola',
  'diagram_batang',
  'diagram_garis',
  'diagram_lingkaran',
  'grafik_koordinat',
  'pecahan_visual',
] as const;

const DIAGRAM_SCHEMA = {
  type: 'object',
  properties: {
    kind: {
      type: 'string',
      enum: [...DIAGRAM_KINDS],
      description:
        'Jenis gambar/grafik yang relevan dengan materi atau soal. Pilih "none" jika murni teks non-visual.',
    },
    title: { type: 'string', description: 'Judul singkat gambar/grafik.' },
    subtitle: { type: 'string', description: 'Keterangan ukuran atau rumus terkait.' },
    dimensions: {
      type: 'object',
      properties: {
        panjang: { type: 'string' },
        lebar: { type: 'string' },
        tinggi: { type: 'string' },
        alas: { type: 'string' },
        sisi: { type: 'string' },
        jariJari: { type: 'string' },
        diameter: { type: 'string' },
        diagonal1: { type: 'string' },
        diagonal2: { type: 'string' },
        atas: { type: 'string' },
        bawah: { type: 'string' },
        pecahanPembilang: { type: 'integer' },
        pecahanPenyebut: { type: 'integer' },
      },
    },
    labels: {
      type: 'array',
      items: { type: 'string' },
      description: 'Label kategori untuk diagram batang/garis/lingkaran atau sumbu grafik.',
    },
    values: {
      type: 'array',
      items: { type: 'number' },
      description: 'Nilai angka yang sesuai urutan labels.',
    },
    unit: { type: 'string', description: 'Satuan ukur, mis. "cm", "m", "%", "siswa".' },
  },
  required: ['kind', 'title'],
};

const EXTRACTION_SCHEMA = {
  type: 'object',
  properties: {
    bookSummary: {
      type: 'string',
      description: 'Ringkasan isi buku dalam 2-3 kalimat Bahasa Indonesia.',
    },
    unreadablePages: {
      type: 'string',
      description:
        'Daftar nomor halaman yang gagal dibaca atau buram, misalnya "hal. 12, 15", atau "-" jika seluruh halaman terbaca.',
    },
    chapters: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          gradeLevel: {
            type: 'string',
            description:
              'Jenjang kelas buku bila tersedia (gunakan format baku: "Kelas 4 SD", "Kelas 5 SD", "Kelas 6 SD", "Kelas 7 SMP", "Kelas 8 SMP", "Kelas 9 SMP", "Kelas 10 SMA", "Kelas 11 SMA", "Kelas 12 SMA", atau "Umum").',
          },
          chapterNumber: {
            type: 'integer',
            description: 'Nomor urut bab (1, 2, 3, ...).',
          },
          chapterTitle: { type: 'string', description: 'Judul bab sesuai isi buku.' },
          subchapterTitle: { type: 'string', description: 'Judul subbab utama pada bab ini.' },
          pageRange: {
            type: 'string',
            description: 'Nomor atau rentang halaman asli di PDF (mis. "hal. 1-18").',
          },
          summary: {
            type: 'string',
            description:
              'Penjelasan konsep dasar bab dengan kalimat pendek, rapi, dan mudah dipahami pemula.',
          },
          definitions: { type: 'string', description: 'Definisi atau istilah kunci dalam bab ini.' },
          formulas: {
            type: 'string',
            description:
              'Rumus matematika dan arti simbolnya jika ada (pertahankan pangkat, pecahan, akar, indeks), atau "-" jika tidak ada.',
          },
          examples: {
            type: 'string',
            description: 'Contoh soal dan langkah penyelesaian yang rapi dari buku.',
          },
          mathTricks: {
            type: 'string',
            description:
              'Analisis Tips & Trik Hitung Cepat / Strategi Cerdas khusus bab ini: cantumkan Cara Biasa vs Trik Cepat, contoh singkat, dan syarat berlakunya.',
          },
          diagram: DIAGRAM_SCHEMA,
        },
        required: [
          'gradeLevel',
          'chapterNumber',
          'chapterTitle',
          'subchapterTitle',
          'pageRange',
          'summary',
          'definitions',
          'formulas',
          'examples',
          'mathTricks',
          'diagram',
        ],
      },
    },
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          gradeLevel: { type: 'string', description: 'Jenjang kelas yang sesuai.' },
          chapterNumber: { type: 'integer', description: 'Nomor bab terkait (1, 2, 3...).' },
          chapterTitle: { type: 'string', description: 'Judul bab terkait dari soal ini.' },
          subPackageIndex: {
            type: 'integer',
            description:
              '1 untuk Sub-Paket Dasar (C1-C2), 2 untuk Sub-Paket Penerapan (C3-C4), 3 untuk Sub-Paket HOTS (C5-C6).',
          },
          pageNumber: { type: 'string', description: 'Nomor halaman rujukan dalam PDF.' },
          bloomLevel: {
            type: 'string',
            enum: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'],
            description: 'Tingkat kognitif Bloom revisi.',
          },
          questionType: {
            type: 'string',
            enum: ['pilihan_ganda', 'benar_salah', 'isian_singkat', 'uraian', 'kasus'],
            description: 'Format butir soal.',
          },
          sourceType: {
            type: 'string',
            enum: ['asli_buku', 'pengembangan_buku'],
            description:
              'Gunakan "asli_buku" jika soal diambil dari latihan/contoh di buku, atau "pengembangan_buku" jika dikembangkan dari materi buku.',
          },
          errorFocus: {
            type: 'string',
            enum: ['konsep', 'perhitungan', 'grafik_bangun', 'ketelitian'],
            description: 'Jenis kesalahan utama yang paling sering terjadi bila peserta salah menjawab.',
          },
          indicator: { type: 'string', description: 'Indikator pencapaian kompetensi soal.' },
          prompt: { type: 'string', description: 'Teks pertanyaan lengkap dan jelas.' },
          options: {
            type: 'array',
            items: { type: 'string' },
            description: 'Pilihan jawaban (4 opsi untuk pilihan_ganda, atau [] untuk uraian/isian).',
          },
          correctAnswer: { type: 'string', description: 'Kunci jawaban yang tepat dan ringkas.' },
          explanation: { type: 'string', description: 'Pembahasan langkah demi langkah yang sistematis.' },
          diagram: DIAGRAM_SCHEMA,
        },
        required: [
          'gradeLevel',
          'chapterNumber',
          'chapterTitle',
          'subPackageIndex',
          'pageNumber',
          'bloomLevel',
          'questionType',
          'sourceType',
          'errorFocus',
          'indicator',
          'prompt',
          'options',
          'correctAnswer',
          'explanation',
          'diagram',
        ],
      },
    },
  },
  required: ['bookSummary', 'unreadablePages', 'chapters', 'questions'],
};

const CHAPTER_QUESTIONS_SCHEMA = {
  type: 'object',
  properties: {
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          bloomLevel: { type: 'string', enum: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'] },
          questionType: {
            type: 'string',
            enum: ['pilihan_ganda', 'benar_salah', 'isian_singkat', 'uraian', 'kasus'],
          },
          sourceType: { type: 'string', enum: ['asli_buku', 'pengembangan_buku'] },
          errorFocus: {
            type: 'string',
            enum: ['konsep', 'perhitungan', 'grafik_bangun', 'ketelitian'],
          },
          pageNumber: { type: 'string' },
          indicator: { type: 'string' },
          prompt: { type: 'string' },
          options: { type: 'array', items: { type: 'string' } },
          correctAnswer: { type: 'string' },
          explanation: { type: 'string' },
          diagram: DIAGRAM_SCHEMA,
        },
        required: [
          'bloomLevel',
          'questionType',
          'sourceType',
          'errorFocus',
          'pageNumber',
          'indicator',
          'prompt',
          'options',
          'correctAnswer',
          'explanation',
          'diagram',
        ],
      },
    },
  },
  required: ['questions'],
};

const ENRICH_CHAPTER_SCHEMA = {
  type: 'object',
  properties: {
    mathTricks: {
      type: 'string',
      description:
        'Tips & trik hitung cepat / strategi jitu khusus bab ini: tulis singkat cara biasa vs cara cepat + syarat penggunaannya.',
    },
    diagram: DIAGRAM_SCHEMA,
  },
  required: ['mathTricks', 'diagram'],
};

const REMEDIAL_QUESTION_SCHEMA = {
  type: 'object',
  properties: {
    prompt: { type: 'string', description: 'Teks soal pengganti dengan angka/konteks baru.' },
    options: {
      type: 'array',
      items: { type: 'string' },
      description: '4 pilihan jawaban untuk pilihan ganda, atau [] untuk uraian.',
    },
    correctAnswer: {
      type: 'string',
      description: 'Kunci jawaban yang tepat (persis sama dengan salah satu opsi jika pilihan ganda).',
    },
    explanation: {
      type: 'string',
      description: 'Pembahasan langkah demi langkah sesuai angka baru.',
    },
    errorFocus: {
      type: 'string',
      enum: ['konsep', 'perhitungan', 'grafik_bangun', 'ketelitian'],
    },
    diagram: DIAGRAM_SCHEMA,
  },
  required: ['prompt', 'options', 'correctAnswer', 'explanation', 'errorFocus', 'diagram'],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/books/extract', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({
          error: 'Kunci API Gemini belum dikonfigurasi di server.',
        });
        return;
      }

      const body = (req.body || {}) as ExtractBookRequestBody;
      const base64Data = (body.base64Data || '').trim();
      const title = (body.title || body.fileName || 'Buku Referensi').trim();
      const category = (body.category || 'Matematika').trim();
      const author = (body.author || '').trim();
      const requestedQuestions = Math.max(4, Math.min(18, Number(body.questionCount) || 9));

      if (!base64Data || base64Data.length < 100) {
        res.status(400).json({ error: 'File PDF tidak valid atau kosong.' });
        return;
      }

      const cleanBase64 = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;

      const promptText = `Anda adalah ahli kurikulum dan penyusun platform belajar adaptif "Bismillah PPG dan PNS".
Ekstrak isi file PDF berjudul "${title}" (Kategori: ${category}${author ? `, Penulis: ${author}` : ''}) ke dalam pemetaan BAB yang rapi, minimalis, dan mudah dipahami.

ATURAN KETAT:
1. Gunakan HANYA isi yang benar-benar ada pada PDF terlampir. DILARANG mengarang halaman atau hukum fiktif.
2. Catat nomor halaman yang buram/gagal dibaca pada "unreadablePages", atau isi "-" jika terbaca baik.
3. PETAKAN BAB SECARA BERURUTAN (Bab 1, Bab 2, Bab 3, dst. hingga maksimal 10 bab utama di PDF) dengan nomor "chapterNumber" (1, 2, 3...) dan jenjang kelas ("Kelas 4 SD" sampai "Kelas 12 SMA" atau "Umum").
4. Setiap bab WAJIB memiliki:
   - "summary": Penjelasan konsep dari dasar yang terstruktur dan ringkas.
   - "formulas": Pertahankan simbol, pangkat, pecahan, akar, indeks, dan arti simbolnya.
   - "mathTricks": Analisis TIPS & TRIK HITUNG CEPAT atau strategi cerdas khusus materi bab tersebut (Cara Biasa vs Cara Cepat + syarat berlaku). Untuk materi non-hitung (PPKn/Pedagogik), berikan trik cepat menganalisis soal/kasusnya.
   - "diagram": Apabila bab membahas bangun datar, bangun ruang, data statistik/grafik, koordinat, atau pecahan, ISI spesifikasi "diagram" dengan angka/dimensi nyata dari materi agar sistem menggambar ilustrasinya secara otomatis! Jika tidak relevan visual, set kind: "none".
5. Hasilkan ${requestedQuestions} soal awal dari bab-bab yang diekstrak, sebarkan ke "subPackageIndex" 1 (C1-C2), 2 (C3-C4), dan 3 (C5-C6), lengkap dengan "errorFocus" dan "diagram" jika soal melibatkan gambar bangun/grafik.`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: [
          {
            type: 'document',
            mime_type: 'application/pdf',
            data: cleanBase64,
          },
          {
            type: 'text',
            text: promptText,
          },
        ],
        system_instruction:
          'Ekstrak buku PDF menjadi ruang-ruang bab terstruktur berbahasa Indonesia lengkap dengan tips trik hitung cepat, spesifikasi diagram visual bangun/grafik, dan soal C1-C6.',
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: EXTRACTION_SCHEMA,
        },
        store: false,
      });

      const rawOutput = interaction.output_text?.trim();
      if (!rawOutput) {
        res.status(502).json({
          error: 'Sistem AI tidak mengembalikan hasil ekstraksi. Coba unggah PDF dengan ukuran lebih ringkas.',
        });
        return;
      }

      const parsed = JSON.parse(rawOutput);
      res.json({ ok: true, data: parsed });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('Error extracting PDF:', msg);
      if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error: 'Batas permintaan AI sementara tercapai. Tunggu beberapa saat lalu coba lagi.',
        });
        return;
      }
      if (msg.includes('403') || msg.includes('API_KEY_INVALID')) {
        res.status(500).json({
          error: 'Konfigurasi kunci API Gemini belum valid di panel Secrets.',
        });
        return;
      }
      res.status(500).json({
        error: 'Gagal mengekstrak PDF. Pastikan file tidak terenkripsi password dan ukurannya di bawah 15 MB.',
      });
    }
  });

  app.post('/api/books/generate-chapter-questions', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({ error: 'Kunci API Gemini belum dikonfigurasi di server.' });
        return;
      }

      const body = (req.body || {}) as GenerateChapterQuestionsBody;
      const chapterTitle = (body.chapterTitle || '').trim();
      if (!chapterTitle) {
        res.status(400).json({ error: 'Judul bab wajib disertakan.' });
        return;
      }

      const subPackageIndex = Math.max(1, Math.min(4, Number(body.subPackageIndex) || 1));
      const count = Math.max(3, Math.min(12, Number(body.count) || 10));

      const packageGuide =
        subPackageIndex === 1
          ? 'Sub-Paket 1 (Pemahaman Dasar C1–C2): fokus pada definisi, konsep dasar, pengenalan simbol/rumus, dan variasi soal mudah ke sedang.'
          : subPackageIndex === 2
            ? 'Sub-Paket 2 (Penerapan & Analisis C3–C4): fokus pada penerapan rumus, soal cerita kontekstual, analisis diagram/bangun, dan deteksi jebakan perhitungan.'
            : subPackageIndex === 3
              ? 'Sub-Paket 3 (Evaluasi & Kreasi HOTS C5–C6): fokus pada evaluasi kebenaran argumen/solusi (C5) dan soal terbuka/perancangan strategi (C6 uraian/kasus).'
              : 'Paket Uji Kompetensi Bab (Campuran C1–C6): uji ketuntasan seluruh konsep bab dari tingkat dasar hingga analisis akhir.';

      const promptText = `Susun ${count} soal latihan berkualitas tinggi berbahasa Indonesia untuk bab berikut:
- Buku: ${body.bookTitle || 'Buku Referensi'}
- Kategori: ${body.category || 'Matematika'}
- Jenjang: ${body.gradeLevel || 'Umum'}
- Bab ${body.chapterNumber || 1}: ${chapterTitle}
- Ringkasan Materi: ${body.summary || '-'}
- Definisi: ${body.definitions || '-'}
- Rumus: ${body.formulas || '-'}
- Contoh Soal: ${body.examples || '-'}

TARGET PAKET: ${packageGuide}

ATURAN:
1. Buat tepat ${count} soal yang saling berbeda angkanya/kasusnya dan mudah dipahami.
2. Untuk soal pilihan ganda, berikan tepat 4 opsi (A, B, C, D) dan cantumkan "correctAnswer" persis sama dengan salah satu opsi agar penilaian otomatis akurat. Untuk soal C6 uraian/kasus boleh options: [].
3. Jika soal membahas bangun datar, bangun ruang, pecahan, grafik koordinat, atau diagram statistik, WAJIB isi "diagram" sesuai angka di soal agar gambar/grafiknya digambar langsung! Jika tidak butuh gambar, set kind: "none".
4. Isi "errorFocus" dengan fokus kesalahan paling umum ("perhitungan", "konsep", "grafik_bangun", atau "ketelitian") dan tulis "explanation" langkah demi langkah yang sangat jelas.`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: promptText,
        system_instruction:
          'Anda penyusun soal adaptif Taksonomi Bloom C1-C6 untuk persiapan PPG dan PNS. Kembalikan JSON valid sesuai skema.',
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: CHAPTER_QUESTIONS_SCHEMA,
        },
        store: false,
      });

      const rawOutput = interaction.output_text?.trim();
      if (!rawOutput) {
        res.status(502).json({ error: 'Gagal menghasilkan soal sub-paket bab ini.' });
        return;
      }

      const parsed = JSON.parse(rawOutput);
      res.json({ ok: true, data: parsed });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('Error generating chapter questions:', msg);
      res.status(500).json({ error: `Gagal membuat soal bab: ${msg}` });
    }
  });

  app.post('/api/books/enrich-chapter', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({ error: 'Kunci API Gemini belum dikonfigurasi di server.' });
        return;
      }
      const body = (req.body || {}) as EnrichChapterBody;
      const chapterTitle = (body.chapterTitle || '').trim();
      if (!chapterTitle) {
        res.status(400).json({ error: 'Judul bab wajib diisi.' });
        return;
      }

      const promptText = `Analisis materi bab berikut untuk menghasilkan:
1) Tips & Trik Hitung Cepat / Cara Praktis yang sahih secara matematis (Cara Biasa vs Cara Cepat + syarat penggunaan).
2) Spesifikasi gambar bangun datar, bangun ruang, pecahan, atau diagram/grafik statistik jika relevan dengan materi bab ini.

Judul Buku: ${body.bookTitle || '-'} (${body.category || '-'})
Bab: ${chapterTitle}
Materi: ${body.summary || '-'}
Rumus: ${body.formulas || '-'}
Contoh: ${body.examples || '-'}`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: promptText,
        system_instruction:
          'Berikan tips dan trik hitung cepat yang jelas serta spesifikasi visual bangun/grafik untuk bab ini dalam format JSON.',
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: ENRICH_CHAPTER_SCHEMA,
        },
        store: false,
      });

      const rawOutput = interaction.output_text?.trim();
      if (!rawOutput) {
        res.status(502).json({ error: 'AI tidak mengembalikan analisis bab.' });
        return;
      }
      res.json({ ok: true, data: JSON.parse(rawOutput) });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('Error enriching chapter:', msg);
      res.status(500).json({ error: `Gagal menganalisis bab: ${msg}` });
    }
  });

  app.post('/api/books/remedial-variant', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({ error: 'Kunci API Gemini belum dikonfigurasi di server.' });
        return;
      }

      const body = (req.body || {}) as RemedialVariantBody;
      const originalPrompt = (body.originalPrompt || '').trim();
      if (!originalPrompt) {
        res.status(400).json({ error: 'Soal asal wajib disertakan.' });
        return;
      }

      const attemptNum = Math.max(2, Number(body.attemptNumber) || 2);
      const avoided = Array.isArray(body.previousPrompts)
        ? body.previousPrompts.slice(-4).join(' | ')
        : originalPrompt;

      const promptText = `Siswa baru saja MENJAWAB SALAH pada percobaan sebelumnya. Buat tepat 1 soal pengganti (Percobaan ke-${attemptNum}) untuk MENGULANGI KONSEP DAN MATERI YANG SAMA PERSIS, tetapi WAJIB MENGGANTI ANGKA-ANGKA / SKENARIO SOALNYA agar siswa tidak sekadar menebak jawaban lama!

Detail Soal Sebelumnya:
- Kategori/Bab: ${body.category || 'Umum'} — ${body.chapterTitle || '-'}
- Level Bloom: ${body.bloomLevel || 'C3'}
- Soal Lama: ${originalPrompt}
- Jawaban Benar Lama: ${body.originalCorrectAnswer || '-'}
- Jawaban Salah Siswa: ${body.userWrongAnswer || '-'}
- Variasi yang HARUS DIHINDARI (jangan ulangi angka yang sama): ${avoided}

ATURAN KETAT:
1. Konsep, rumus, dan tingkat kesulitannya tetap sama dengan soal lama, tetapi ubah angka-angkanya (atau konteks bilangannya) secara bersih sehingga hasil akhirnya bilangan bulat/pecahan rapi yang mudah dihitung.
2. Untuk soal pilihan ganda, berikan 4 opsi berbeda dan pastikan "correctAnswer" sama persis dengan salah satu opsi.
3. Jika soal memerlukan gambar bangun/grafik, isi "diagram" sesuai ANGKA BARU pada soal ini; jika tidak, set kind: "none".
4. Sertakan pembahasan langkah demi langkah yang membantu siswa menghindari kesalahan sebelumnya.`;

      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: promptText,
        system_instruction:
          'Buat soal remedial dengan materi/konsep identik namun angka berbeda untuk melatih ketuntasan siswa.',
        generation_config: { thinking_level: 'minimal' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: REMEDIAL_QUESTION_SCHEMA,
        },
        store: false,
      });

      const rawOutput = interaction.output_text?.trim();
      if (!rawOutput) {
        res.status(502).json({ error: 'Gagal membuat soal pengganti angka berbeda.' });
        return;
      }
      res.json({ ok: true, data: JSON.parse(rawOutput) });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('Error generating remedial variant:', msg);
      res.status(500).json({ error: `Gagal membuat soal pengganti: ${msg}` });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server Bismillah PPG dan PNS berjalan di http://0.0.0.0:${port}`);
  });
}

void startServer();
