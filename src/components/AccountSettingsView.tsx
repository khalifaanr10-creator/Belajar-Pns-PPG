import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  LogIn,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { SCHEMA_LIMITS, type TargetExam } from '../types/user';

interface AccountSettingsViewProps {
  onOpenRecordModal: () => void;
}

export function AccountSettingsView({ onOpenRecordModal }: AccountSettingsViewProps) {
  const {
    authReady,
    firebaseUser,
    profile,
    rememberedSession,
    assessments,
    authLoading,
    dataLoading,
    authError,
    signInWithGoogle,
    logout,
    updateUserProfile,
    deleteAssessment,
    clearAuthError,
  } = useAuth();

  const [displayName, setDisplayName] = useState('');
  const [targetExam, setTargetExam] = useState<TargetExam>('PPG_DAN_PNS');
  const [masteryTarget, setMasteryTarget] = useState(90);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileNotice, setProfileNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName);
      setTargetExam(profile.targetExam);
      setMasteryTarget(profile.masteryStandardTarget);
      setAvatarError(false);
    }
  }, [profile]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileNotice(null);
    if (displayName.trim().length < SCHEMA_LIMITS.DISPLAY_NAME_MIN) {
      setProfileNotice({ type: 'err', text: 'Nama pengguna minimal 2 karakter.' });
      return;
    }
    setSavingProfile(true);
    try {
      await updateUserProfile({
        displayName,
        targetExam,
        masteryStandardTarget: masteryTarget,
      });
      setProfileNotice({
        type: 'ok',
        text: 'Nama pengguna dan pengaturan profil berhasil disimpan ke database.',
      });
    } catch (err) {
      setProfileNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menyimpan profil.',
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const formatDate = (ms: number) =>
    new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ms));

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-xl border border-[#C89B3C]/45 bg-[#F3EDE0] p-5 sm:p-6">
        <p className="text-xs font-semibold text-[#9A7220]">
          Tahap 2 · Akun Google, Tempat Nama & Penyimpanan Riwayat Penilaian
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0F2547]">
          Pengaturan Akun & Profil Belajar
        </h1>
        <p className="mt-1.5 text-sm text-[#4A5568] max-w-2xl">
          Tautkan akun Google Anda agar nama pengguna, target belajar, dan seluruh riwayat penilaian tersimpan permanen lintas sesi dan perangkat.
        </p>
      </div>

      {authError && (
        <div
          className="flex items-center justify-between gap-3 rounded-xl border border-[#DC2626]/35 bg-[#DC2626]/5 px-4 py-3 text-sm text-[#DC2626]"
          role="alert"
        >
          <span>{authError}</span>
          <button
            type="button"
            onClick={clearAuthError}
            className="text-xs font-semibold underline shrink-0"
          >
            Tutup
          </button>
        </div>
      )}

      {/* 1. Google Account Link Card */}
      <section className="rounded-xl border border-[#E5DEC9] bg-white p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="h-14 w-14 shrink-0 rounded-full border border-[#E5DEC9] bg-[#0F2547] text-white flex items-center justify-center overflow-hidden font-display text-xl font-bold">
              {profile?.photoUrl && !avatarError ? (
                <img
                  src={profile.photoUrl}
                  alt={profile.displayName}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>
                  {(profile?.displayName || 'G').charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <div className="min-w-0">
              {!authReady ? (
                <p className="text-sm text-[#4A5568]">Memeriksa status akun Google...</p>
              ) : firebaseUser && profile ? (
                <>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-lg font-bold text-[#0F2547] truncate">
                      {profile.displayName}
                    </h2>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] whitespace-nowrap">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Terhubung Google</span>
                    </span>
                  </div>
                  <p className="text-xs text-[#4A5568] truncate mt-0.5">{profile.email}</p>
                  <p className="text-[11px] text-[#4A5568] mt-1">
                    Riwayat penilaian tersinkron otomatis ke database akun Anda.
                  </p>
                </>
              ) : rememberedSession ? (
                <>
                  <h2 className="font-display text-lg font-bold text-[#0F2547]">
                    Sesi Terakhir: {rememberedSession.displayName}
                  </h2>
                  <p className="text-xs text-[#4A5568] mt-0.5">
                    Klik lanjutkan untuk masuk kembali ke akun {rememberedSession.email} dan memulihkan riwayat belajar Anda.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="font-display text-lg font-bold text-[#0F2547]">
                    Masuk di Perangkat Ini
                  </h2>
                  <p className="text-xs text-[#4A5568] mt-0.5">
                    Login sekali dengan akun Google agar sesi dan riwayat progres tersimpan otomatis di perangkat ini serta tersinkron antar-perangkat.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="shrink-0">
            {firebaseUser ? (
              <button
                type="button"
                onClick={() => void logout()}
                disabled={authLoading}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-4 py-2.5 text-sm font-semibold text-[#0F2547] hover:bg-[#F3EDE0] transition-colors whitespace-nowrap disabled:opacity-50"
              >
                <LogOut className="h-4 w-4" />
                <span>Keluar Akun</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void signInWithGoogle(rememberedSession?.email)}
                disabled={authLoading || !authReady}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors whitespace-nowrap disabled:opacity-50"
              >
                <LogIn className="h-4 w-4 text-[#C89B3C]" />
                <span>
                  {authLoading
                    ? 'Menghubungkan...'
                    : rememberedSession
                      ? `Lanjutkan sebagai ${rememberedSession.displayName}`
                      : 'Masuk dengan Akun Google'}
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. Tempat Nama & Target Belajar + Security Info */}
      {firebaseUser && profile && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveProfile}
            className="lg:col-span-7 rounded-xl border border-[#E5DEC9] bg-white p-6 space-y-4"
          >
            <div className="flex items-center gap-2 pb-3 border-b border-[#E5DEC9]">
              <UserCheck className="h-5 w-5 text-[#9A7220]" />
              <h2 className="font-display text-lg font-bold text-[#0F2547]">
                Tempat Nama & Target Belajar
              </h2>
            </div>

            <div>
              <label
                htmlFor="profile-display-name"
                className="block text-sm font-semibold text-[#0F2547] mb-1.5"
              >
                Nama Pengguna (Ditampilkan di Dashboard & Laporan)
              </label>
              <input
                id="profile-display-name"
                type="text"
                minLength={SCHEMA_LIMITS.DISPLAY_NAME_MIN}
                maxLength={SCHEMA_LIMITS.DISPLAY_NAME_MAX}
                value={displayName}
                onChange={(e) => {
                  setDisplayName(e.target.value);
                  setProfileNotice(null);
                }}
                placeholder="Masukkan nama lengkap atau nama panggilan Anda"
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3.5 py-2.5 text-sm text-[#0F2547] focus:border-[#0F2547] focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/35"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="profile-target-exam"
                  className="block text-sm font-semibold text-[#0F2547] mb-1.5"
                >
                  Fokus Persiapan Ujian
                </label>
                <select
                  id="profile-target-exam"
                  value={targetExam}
                  onChange={(e) => setTargetExam(e.target.value as TargetExam)}
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3.5 py-2.5 text-sm text-[#0F2547] focus:border-[#0F2547] focus:outline-none"
                >
                  <option value="PPG_DAN_PNS">PPG dan PNS / ASN</option>
                  <option value="PPG">PPG (Pendidikan Profesi Guru)</option>
                  <option value="PNS">Seleksi PNS / ASN</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="profile-mastery"
                  className="block text-sm font-semibold text-[#0F2547] mb-1.5"
                >
                  Target Penguasaan Adaptif ({masteryTarget}%)
                </label>
                <input
                  id="profile-mastery"
                  type="range"
                  min={SCHEMA_LIMITS.MASTERY_MIN}
                  max={SCHEMA_LIMITS.MASTERY_MAX}
                  step={5}
                  value={masteryTarget}
                  onChange={(e) => setMasteryTarget(Number(e.target.value))}
                  className="w-full accent-[#0F2547] mt-2"
                />
                <div className="flex justify-between text-[11px] font-mono-nums text-[#4A5568] mt-1">
                  <span>60%</span>
                  <span>90% (Minimal Lulus)</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            {profileNotice && (
              <p
                className={`text-xs font-medium ${
                  profileNotice.type === 'ok' ? 'text-[#15803D]' : 'text-[#DC2626]'
                }`}
                role="status"
              >
                {profileNotice.text}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors disabled:opacity-50"
              >
                <CheckCircle2 className="h-4 w-4 text-[#C89B3C]" />
                <span>{savingProfile ? 'Menyimpan...' : 'Simpan Nama & Pengaturan'}</span>
              </button>
            </div>
          </form>

          <div className="lg:col-span-5 rounded-xl border border-[#E5DEC9] bg-white p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-[#E5DEC9]">
              <ShieldCheck className="h-5 w-5 text-[#15803D]" />
              <h2 className="font-display text-lg font-bold text-[#0F2547]">
                Keamanan Data Akun
              </h2>
            </div>
            <ul className="space-y-3 text-sm text-[#4A5568]">
              <li>
                • Data nama, profil, dan riwayat penilaian hanya dapat diakses oleh akun Google pemiliknya sendiri.
              </li>
              <li>
                • Riwayat belajar tidak hanya disimpan di browser lokal, sehingga tetap aman meski Anda berpindah perangkat atau membersihkan cache.
              </li>
              <li>
                • Kunci API layanan AI dilindungi di server backend dan tidak disimpan di kode frontend.
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* 3. Persisted Assessment History List */}
      {firebaseUser && (
        <section className="rounded-xl border border-[#E5DEC9] bg-white p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F2547]">
                Riwayat Penilaian Tersimpan ({assessments.length})
              </h2>
              <p className="text-xs text-[#4A5568] mt-0.5">
                Daftar hasil latihan, evaluasi, dan simulasi yang tercatat pada akun Google Anda.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenRecordModal}
              className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors whitespace-nowrap"
            >
              <Plus className="h-4 w-4 text-[#C89B3C]" />
              <span>Catat Penilaian Baru</span>
            </button>
          </div>

          {dataLoading ? (
            <p className="text-sm text-[#4A5568] py-4">Memuat riwayat penilaian dari database...</p>
          ) : assessments.length === 0 ? (
            <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-6 text-center space-y-3">
              <p className="text-sm font-medium text-[#0F2547]">
                Belum ada riwayat penilaian yang tersimpan pada akun ini.
              </p>
              <p className="text-xs text-[#4A5568]">
                Klik tombol &ldquo;Catat Penilaian Baru&rdquo; untuk menyimpan catatan penilaian pertama Anda ke database.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-[#E5DEC9] text-xs font-semibold text-[#4A5568]">
                    <th className="py-3 pr-4">Waktu</th>
                    <th className="py-3 pr-4">Mata Pelajaran</th>
                    <th className="py-3 pr-4">Topik & Bloom</th>
                    <th className="py-3 pr-4 text-right">Skor</th>
                    <th className="py-3 pr-4 text-right">Status</th>
                    <th className="py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DEC9] text-sm">
                  {assessments.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FAF7F0]/70">
                      <td className="py-3 pr-4 text-xs text-[#4A5568] whitespace-nowrap font-mono-nums">
                        {formatDate(item.createdAtMs)}
                      </td>
                      <td className="py-3 pr-4 font-medium text-[#0F2547] whitespace-nowrap">
                        {item.subject}
                      </td>
                      <td className="py-3 pr-4">
                        <p className="font-medium text-[#0F2547]">{item.topicTitle}</p>
                        <p className="text-xs text-[#4A5568]">
                          {item.activityType.toUpperCase()} · Level {item.bloomLevel} ·{' '}
                          {item.correctCount}/{item.questionsCount} benar
                        </p>
                      </td>
                      <td className="py-3 pr-4 text-right font-mono-nums font-bold text-[#0F2547] whitespace-nowrap">
                        {item.scorePercentage.toFixed(1).replace('.', ',')}%
                      </td>
                      <td className="py-3 pr-4 text-right whitespace-nowrap text-xs font-semibold">
                        {item.masteryStatus === 'dikuasai' && (
                          <span className="text-[#15803D]">Dikuasai</span>
                        )}
                        {item.masteryStatus === 'dalam_proses' && (
                          <span className="text-[#0F2547]">Dalam Proses</span>
                        )}
                        {item.masteryStatus === 'perlu_diulang' && (
                          <span className="text-[#D97706]">Perlu Diulang</span>
                        )}
                      </td>
                      <td className="py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => void deleteAssessment(item.id)}
                          aria-label={`Hapus riwayat ${item.topicTitle}`}
                          className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-[#DC2626] hover:bg-[#DC2626]/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Hapus</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
