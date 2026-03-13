import React from 'react';
import { Button } from '../components/Button';

export const JoinSpace: React.FC = () => {
  return (
    <div className="bg-background-dark text-white min-h-screen flex flex-col font-display">
      <header className="flex items-center justify-between px-6 pt-14 pb-4">
        <button className="w-10 h-10 flex items-center justify-start text-white/80 hover:text-white transition-colors">
          <span className="material-symbols-outlined !text-[28px]">chevron_left</span>
        </button>
        <h1 className="text-lg font-semibold tracking-tight">Join a Space</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 flex flex-col px-8 pt-12">
        <div className="w-full max-w-sm mx-auto flex flex-col items-center">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold mb-3">Enter Access Code</h2>
            <p className="text-slate-400 text-sm leading-relaxed font-light">
              Enter the 6-digit code shared by your space admin.
            </p>
          </div>

          <div className="flex gap-2 mb-8">
            {[7, 2, 4].map((num, i) => (
              <div key={i} className="w-12 h-14 bg-surface-dark border border-white/10 rounded-xl flex items-center justify-center">
                <span className="text-xl font-semibold text-primary">{num}</span>
              </div>
            ))}
            {[0, 1, 2].map((_, i) => (
              <div key={i} className="w-12 h-14 bg-surface-dark border border-white/10 rounded-xl flex items-center justify-center">
                <span className="w-2 h-2 bg-slate-600 rounded-full"></span>
              </div>
            ))}
          </div>

          <button className="text-primary text-sm font-medium hover:underline">
            Didn't receive a code?
          </button>
        </div>
      </main>

      <footer className="px-8 pb-12 pt-6">
        <div className="max-w-sm mx-auto">
          <Button fullWidth size="lg">
            Join Now
          </Button>
          <p className="text-center text-slate-500 text-[10px] uppercase tracking-[0.2em] font-medium mt-8">
            Secure Space Access
          </p>
        </div>
      </footer>
    </div>
  );
};
