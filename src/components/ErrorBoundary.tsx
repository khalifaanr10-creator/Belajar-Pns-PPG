import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Terjadi kesalahan yang tidak terduga.',
    };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('ErrorBoundary caught error:', error, info);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F0] text-[#0F2547] flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-xl border border-[#E5DEC9] bg-white p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-6 w-6 text-[#DC2626] shrink-0" />
              <h1 className="font-display text-xl font-bold text-[#0F2547]">
                Terjadi Gangguan Koneksi atau Izin Data
              </h1>
            </div>
            <p className="text-sm text-[#4A5568] leading-relaxed">
              Aplikasi mengalami kendala saat memproses data. Anda dapat memuat ulang halaman untuk memulihkan sesi belajar Anda.
            </p>
            <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF7F0] p-3 text-xs font-mono-nums text-[#4A5568] break-words">
              {this.state.errorMessage}
            </div>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1A365D] transition-colors"
            >
              <RotateCcw className="h-4 w-4 text-[#C89B3C]" />
              <span>Muat Ulang Aplikasi</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
