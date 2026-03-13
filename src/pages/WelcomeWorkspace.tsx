import React from 'react';
import { Button } from '../components/Button';

export const WelcomeWorkspace: React.FC = () => {
  return (
    <div className="bg-background-dark text-white min-h-screen flex flex-col items-center justify-center p-8 font-display">
      <div className="w-full max-w-sm flex flex-col items-center text-center space-y-12">
        <div className="relative flex items-center justify-center w-32 h-32 rounded-3xl bg-surface-dark border border-white/5 shadow-2xl before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-[140px] before:h-[140px] before:bg-primary/15 before:blur-[70px] before:-z-10">
          <span className="material-symbols-outlined text-primary text-6xl">hub</span>
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Welcome to Your Workspace
          </h1>
          <p className="text-slate-400 text-base leading-relaxed font-light">
            To start tracking and planning, you need to be part of a Space. You can create your own or join an existing one.
          </p>
        </div>

        <div className="w-full space-y-4 pt-4">
          <Button fullWidth size="lg">
            Create a New Space
          </Button>
          <Button fullWidth size="lg" variant="outline">
            Join a Space
          </Button>
        </div>

        <div className="pt-8">
          <p className="text-slate-500 text-xs uppercase tracking-[0.2em] font-medium">
            Lifestyle & Finance Management
          </p>
        </div>
      </div>
    </div>
  );
};
