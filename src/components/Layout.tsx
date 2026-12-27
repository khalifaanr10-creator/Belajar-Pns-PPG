import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  BookMarked,
  Calculator,
  ClipboardCheck,
  FileQuestion,
  FolderPlus,
  GraduationCap,
  Landmark,
  LayoutDashboard,
  Lightbulb,
  LogIn,
  Menu,
  Pencil,
  Plus,
  Settings,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  CORE_NAV_ITEMS,
  type CoreNavId,
  type CustomCategory,
  type NavId,
} from '../types/navigation';
import { SCHEMA_LIMITS } from '../types/user';

interface LayoutProps {
  activeNav: NavId;
  onSelectNav: (id: NavId) => void;
  customCategories: CustomCategory[];
  onAddCategory: (name: string, description: string) => Promise<void> | void;
  children: React.ReactNode;
}

const NAV_ICONS: Record<CoreNavId, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  matematika: Calculator,
  ppkn: Landmark,
  pedagogik: GraduationCap,
  'bank-soal': FileQuestion,
  'tips-trik': Lightbulb,
  'simulasi-ujian': ClipboardCheck,
  laporan: BarChart3,
  pengaturan: Settings,
};

const GROUP_LABELS: Record<'utama' | 'materi' | 'evaluasi' | 'sistem', string> = {
  utama: 'Utama',
  materi: 'Materi Belajar',
  evaluasi: 'Latihan & Ujian',
  sistem: 'Laporan & Akun',
};

export function Layout({
  activeNav,
  onSelectNav,
  customCategories,
  onAddCategory,
  children,
}: LayoutProps) {
  const { authReady, firebaseUser, profile, rememberedSession, authLoading, signInWithGoogle } =
    useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [addCatOpen, setAddCatOpen] = useState(false);
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catError, setCatError] = useState('');
  const [catSubmitting, setCatSubmitting] = useState(false);
  const [crestImgError, setCrestImgError] = useState(false);
  const [avatarImgError, setAvatarImgError] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setAddCatOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    setAvatarImgError(false);
  }, [profile?.photoUrl]);

  const activeConfig = (() => {
    if (activeNav.startsWith('kategori:')) {
      const catId = activeNav.replace('kategori:', '');
      const found = customCategories.find((c) => c.id === catId);
      return {
        label: found ? found.name : 'Kategori Tambahan',
        description: found ? found.description : 'Kategori materi tambahan.',
        stageLabel: 'Materi Tambahan',
      };
    }
    const core = CORE_NAV_ITEMS.find((item) => item.id === activeNav);
    return core ?? CORE_NAV_ITEMS[0];
  })();

  const handleNavigate = (id: NavId) => {
    onSelectNav(id);
    setMobileMenuOpen(false);
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = catName.trim();
    if (trimmed.length < SCHEMA_LIMITS.CATEGORY_NAME_MIN) {
      setCatError('Nama kategori minimal 2 karakter.');
      return;
    }
    setCatSubmitting(true);
    try {
      await onAddCategory(
        trimmed,
        catDesc.trim() || `Ruang belajar mandiri untuk materi ${trimmed} terstruktur per bab.`
      );
      setCatName('');
      setCatDesc('');
      setCatError('');
      setAddCatOpen(false);
    } catch (err) {
      setCatError(err instanceof Error ? err.message : 'Gagal menambah kategori.');
    } finally {
      setCatSubmitting(false);
    }
  };

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col bg-[#0F2547] text-[#FAF7F0]">
      {/* Brand Block */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <button
          type="button"
          onClick={() => handleNavigate('dashboard')}
          className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] rounded-lg"
        >
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-[#C89B3C]/40 bg-[#FAF7F0] flex items-center justify-center">
            {!crestImgError ? (
              <img
                src="/src/assets/images/emblem_academic_crest_1797563268909.jpg"
                alt="Lambang Bismillah PPG dan PNS"
                referrerPolicy="no-referrer"
                onError={() => setCrestImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <BookMarked className="h-5 w-5 text-[#0F2547]" />
            )}
          </div>
          <div className="min-w-0">
            <span className="block font-display text-base font-bold leading-tight text-white truncate">
              Bismillah PPG & PNS
            </span>
            <span className="block text-[11px] text-[#E5DEC9]/80 truncate">
              Belajar & Persiapan Ujian
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Tutup menu navigasi"
          className="lg:hidden rounded-lg p-2 text-[#FAF7F0]/80 hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* User Account & Tempat Nama Card */}
      <div className="px-3 pt-3">
        {firebaseUser && profile ? (
          <button
            type="button"
            onClick={() => handleNavigate('pengaturan')}
            className="w-full flex items-center justify-between gap-2.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-left hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-8 w-8 shrink-0 rounded-full bg-[#C89B3C] text-[#0F2547] font-bold text-xs flex items-center justify-center overflow-hidden">
                {profile.photoUrl && !avatarImgError ? (
                  <img
                    src={profile.photoUrl}
                    alt={profile.displayName}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span>{profile.displayName.charAt(0).toUpperCase()}</span>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">{profile.displayName}</p>
                <p className="text-[11px] text-[#E5DEC9]/75 truncate">Tersimpan Otomatis</p>
              </div>
            </div>
            <Pencil className="h-3.5 w-3.5 shrink-0 text-[#C89B3C]" />
          </button>
        ) : rememberedSession ? (
          <button
            type="button"
            onClick={() => void signInWithGoogle(rememberedSession.email)}
            disabled={authLoading || !authReady}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#C89B3C] px-3 py-2 text-xs font-semibold text-[#0F2547] hover:bg-[#D9AE4E] transition-colors disabled:opacity-60"
          >
            <LogIn className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Lanjutkan: {rememberedSession.displayName}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            disabled={authLoading || !authReady}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#C89B3C] px-3 py-2 text-xs font-semibold text-[#0F2547] hover:bg-[#D9AE4E] transition-colors disabled:opacity-60"
          >
            <LogIn className="h-3.5 w-3.5 shrink-0" />
            <span>{authLoading ? 'Menghubungkan...' : 'Masuk Akun Google'}</span>
          </button>
        )}
      </div>

      {/* Navigation Groups */}
      <nav aria-label="Navigasi Utama" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {(['utama', 'materi', 'evaluasi', 'sistem'] as const).map((groupKey) => {
          const items = CORE_NAV_ITEMS.filter((i) => i.group === groupKey);
          return (
            <div key={groupKey}>
              <div className="px-3 mb-1.5 flex items-center justify-between">
                <p className="text-[11px] font-semibold tracking-wider text-[#C89B3C] uppercase">
                  {GROUP_LABELS[groupKey]}
                </p>
                {groupKey === 'materi' && (
                  <button
                    type="button"
                    onClick={() => setAddCatOpen(true)}
                    title="Tambah mata pelajaran baru"
                    className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-[#FAF7F0]/80 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah</span>
                  </button>
                )}
              </div>

              <ul className="space-y-1">
                {items.map((item) => {
                  const Icon = NAV_ICONS[item.id as CoreNavId];
                  const isActive = activeNav === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNavigate(item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors text-left ${
                          isActive
                            ? 'bg-[#C89B3C] text-[#0F2547] font-semibold'
                            : 'text-[#FAF7F0]/85 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? 'text-[#0F2547]' : 'text-[#C89B3C]'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </button>
                    </li>
                  );
                })}

                {groupKey === 'materi' &&
                  customCategories.map((cat) => {
                    const catNavId: NavId = `kategori:${cat.id}`;
                    const isActive = activeNav === catNavId;
                    return (
                      <li key={cat.id}>
                        <button
                          type="button"
                          onClick={() => handleNavigate(catNavId)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors text-left ${
                            isActive
                              ? 'bg-[#C89B3C] text-[#0F2547] font-semibold'
                              : 'text-[#FAF7F0]/85 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <FolderPlus
                            className={`h-4 w-4 shrink-0 ${
                              isActive ? 'text-[#0F2547]' : 'text-[#C89B3C]'
                            }`}
                          />
                          <span className="truncate">{cat.name}</span>
                        </button>
                      </li>
                    );
                  })}
              </ul>
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#0F2547] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen border-r border-[#0F2547]/15">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi"
        >
          <div
            className="fixed inset-0 bg-[#0F2547]/55 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full shadow-xl">
            {renderSidebarContent()}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar (Clean 3-zone header) */}
        <header className="sticky top-0 z-30 bg-[#FAF7F0]/95 backdrop-blur-xs border-b border-[#E5DEC9] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              className="lg:hidden inline-flex items-center justify-center rounded-lg border border-[#E5DEC9] bg-white p-2 text-[#0F2547] hover:bg-[#F3EDE0]"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <button
                type="button"
                onClick={() => handleNavigate('dashboard')}
                className="hidden sm:inline-block font-semibold text-[#0F2547] hover:underline whitespace-nowrap shrink-0"
              >
                Bismillah PPG & PNS
              </button>
              <span className="hidden sm:inline text-[#0F2547]/35" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-[#0F2547] truncate">{activeConfig.label}</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs text-[#4A5568] whitespace-nowrap shrink-0">
            {firebaseUser && profile ? (
              <button
                type="button"
                onClick={() => handleNavigate('pengaturan')}
                className="hover:text-[#0F2547] transition-colors truncate max-w-[220px]"
              >
                Peserta: <strong className="text-[#0F2547]">{profile.displayName}</strong>
              </button>
            ) : (
              <span>{activeConfig.stageLabel}</span>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {activeNav !== 'matematika' ? (
              <button
                type="button"
                onClick={() => handleNavigate('matematika')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors whitespace-nowrap shrink-0"
              >
                <Calculator className="h-4 w-4 text-[#C89B3C]" />
                <span>Ruang Matematika</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNavigate('bank-soal')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors whitespace-nowrap shrink-0"
              >
                <FileQuestion className="h-4 w-4 text-[#C89B3C]" />
                <span>Ke Bank Soal</span>
              </button>
            )}
          </div>
        </header>

        {/* Page Viewport */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-[1280px] w-full mx-auto">
          {children}
        </main>

        <footer className="border-t border-[#E5DEC9] bg-[#F3EDE0]/50 px-4 sm:px-6 lg:px-8 py-5 mt-auto">
          <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#4A5568]">
            <p className="font-medium text-[#0F2547]">
              Bismillah PPG dan PNS — &ldquo;Belajar dari Dasar, Memahami dengan Benar, dan Mempersiapkan Masa Depan.&rdquo;
            </p>
            <p className="whitespace-nowrap">Platform Pembelajaran Adaptif</p>
          </div>
        </footer>
      </div>

      {/* Add Extensible Category Modal */}
      {addCatOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2547]/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-tambah-kategori"
        >
          <div className="w-full max-w-md rounded-xl border border-[#E5DEC9] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="modal-tambah-kategori"
                  className="font-display text-lg font-bold text-[#0F2547]"
                >
                  Tambah Mata Pelajaran Baru
                </h2>
                <p className="mt-1 text-sm text-[#4A5568]">
                  {firebaseUser
                    ? 'Kategori baru akan tersimpan otomatis ke akun Google Anda.'
                    : 'Masuk Google agar kategori tambahan tersimpan permanen.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAddCatOpen(false)}
                aria-label="Tutup modal"
                className="rounded-lg p-1.5 text-[#4A5568] hover:bg-[#F3EDE0] hover:text-[#0F2547]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCategory} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="cat-name"
                  className="block text-sm font-medium text-[#0F2547] mb-1.5"
                >
                  Nama Mata Pelajaran
                </label>
                <input
                  id="cat-name"
                  type="text"
                  maxLength={SCHEMA_LIMITS.CATEGORY_NAME_MAX}
                  value={catName}
                  onChange={(e) => {
                    setCatName(e.target.value);
                    setCatError('');
                  }}
                  placeholder="Contoh: Bahasa Indonesia atau TIU SKD"
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3.5 py-2.5 text-sm text-[#0F2547]"
                />
              </div>

              <div>
                <label
                  htmlFor="cat-desc"
                  className="block text-sm font-medium text-[#0F2547] mb-1.5"
                >
                  Deskripsi Singkat (Opsional)
                </label>
                <textarea
                  id="cat-desc"
                  rows={2}
                  maxLength={SCHEMA_LIMITS.CATEGORY_DESC_MAX}
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  placeholder="Fokus materi yang ingin dipelajari"
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] px-3.5 py-2.5 text-sm text-[#0F2547]"
                />
              </div>

              {catError && (
                <p className="text-xs font-medium text-[#DC2626]" role="alert">
                  {catError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAddCatOpen(false)}
                  className="rounded-lg border border-[#E5DEC9] bg-white px-4 py-2 text-sm font-medium text-[#0F2547] hover:bg-[#F3EDE0]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={catSubmitting}
                  className="rounded-lg bg-[#0F2547] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1A365D] disabled:opacity-50"
                >
                  {catSubmitting ? 'Menyimpan...' : 'Tambahkan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
