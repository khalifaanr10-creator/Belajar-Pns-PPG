import { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { AssessmentRecorderModal } from './components/AssessmentRecorderModal';
import { DashboardView } from './components/DashboardView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { SectionPreviewPages } from './components/SectionPreviewPages';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import type { NavId } from './types/navigation';

function AppShell() {
  const {
    authReady,
    firebaseUser,
    profile,
    dataLoading,
    rememberedSession,
    customCategories,
    addCustomCategory,
    deleteCustomCategory,
    saveLastActiveNav,
  } = useAuth();
  const [activeNav, setActiveNav] = useState<NavId>('dashboard');
  const [recordModalOpen, setRecordModalOpen] = useState(false);
  const restoredNavRef = useRef(false);

  // Pulihkan halaman terakhir pada perangkat yang sama secara otomatis setelah sesi siap
  useEffect(() => {
    if (!authReady || restoredNavRef.current) return;
    if (firebaseUser && rememberedSession && rememberedSession.uid === firebaseUser.uid) {
      const savedNav = rememberedSession.lastActiveNav;
      if (savedNav && (savedNav as string) !== 'perpustakaan') {
        setActiveNav(savedNav);
      }
      restoredNavRef.current = true;
    } else if (!firebaseUser) {
      restoredNavRef.current = true;
    }
  }, [authReady, firebaseUser, rememberedSession]);

  const handleSelectNav = (id: NavId) => {
    setActiveNav(id);
    saveLastActiveNav(id);
  };

  const handleAddCategory = async (name: string, description: string) => {
    const created = await addCustomCategory(name, description);
    handleSelectNav(`kategori:${created.id}`);
  };

  const handleDeleteCustomCategory = (id: string) => {
    void deleteCustomCategory(id);
  };

  const availableSubjects = [
    'Matematika',
    'PPKn / Pendidikan Pancasila',
    'Pedagogik',
    ...customCategories.map((c) => c.name),
  ];

  // Tunggu Firebase memeriksa sesi tersimpan agar tidak berkedip ke halaman pratinjau
  if (!authReady || (firebaseUser && !profile && dataLoading)) {
    return (
      <div className="min-h-screen bg-[#FAF7F0] text-[#0F2547] flex items-center justify-center p-6">
        <div className="rounded-xl border border-[#E5DEC9] bg-white px-8 py-7 text-center space-y-3 max-w-sm w-full">
          <Loader2 className="h-7 w-7 animate-spin text-[#0F2547] mx-auto" />
          <p className="font-display text-lg font-bold text-[#0F2547]">
            Bismillah PPG dan PNS
          </p>
          <p className="text-xs text-[#4A5568]">
            {rememberedSession
              ? `Memulihkan sesi belajar ${rememberedSession.displayName}...`
              : 'Menyiapkan ruang belajar Anda...'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Layout
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        customCategories={customCategories}
        onAddCategory={handleAddCategory}
      >
        {activeNav === 'dashboard' ? (
          <DashboardView
            onNavigate={handleSelectNav}
            onOpenRecordModal={() => setRecordModalOpen(true)}
          />
        ) : (
          <SectionPreviewPages
            activeNav={activeNav}
            customCategories={customCategories}
            onNavigate={handleSelectNav}
            onDeleteCustomCategory={handleDeleteCustomCategory}
            onOpenRecordModal={() => setRecordModalOpen(true)}
          />
        )}
      </Layout>

      <AssessmentRecorderModal
        open={recordModalOpen}
        onClose={() => setRecordModalOpen(false)}
        availableSubjects={availableSubjects}
      />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ErrorBoundary>
  );
}
