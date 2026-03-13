import React from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export const CreateSpace: React.FC = () => {
  return (
    <div className="bg-background-dark text-white min-h-screen flex flex-col font-display">
      <header className="flex items-center justify-between p-6 pt-12">
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-dark border border-white/5 active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-white">chevron_left</span>
        </button>
        <h1 className="text-lg font-semibold">Create New Space</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 px-8 pt-8 flex flex-col items-center">
        <div className="relative mb-12 before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-[160px] before:h-[160px] before:bg-primary/12 before:blur-[70px] before:-z-10">
          <div className="relative w-32 h-32 rounded-full bg-surface-dark border border-white/10 flex items-center justify-center shadow-2xl overflow-hidden group cursor-pointer">
            <span className="material-symbols-outlined text-slate-500 text-5xl">person</span>
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-100 transition-opacity">
              <div className="bg-primary p-2 rounded-full shadow-lg">
                <span className="material-symbols-outlined text-white text-xl font-bold">photo_camera</span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-6">
          <Input label="Space Name" placeholder="e.g., Home, Office, Vacation" />
          <p className="text-slate-400 text-sm text-center font-light leading-relaxed">
            Spaces help you separate your financial life. You can invite members later in the settings.
          </p>
        </div>
      </main>

      <footer className="p-8 pb-12 w-full flex justify-center">
        <div className="w-full max-w-sm">
          <Button fullWidth size="lg">
            Create Space
          </Button>
        </div>
      </footer>
    </div>
  );
};
