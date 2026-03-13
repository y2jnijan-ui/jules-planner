import React from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export const UpdatePassword: React.FC = () => {
  return (
    <div className="bg-background-dark text-white font-display min-h-screen flex flex-col">
      <nav className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-xl px-4 py-3 flex items-center">
        <button className="flex items-center gap-1 group active:opacity-60 transition-opacity">
          <span className="material-symbols-outlined text-white text-2xl">chevron_left</span>
          <span className="text-sm font-medium text-white">Back</span>
        </button>
      </nav>

      <main className="flex-1 px-6 pt-12 pb-8 flex flex-col">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-white mb-3">Create New Password</h1>
          <p className="text-[#9dabb9] text-base leading-relaxed max-w-[280px]">
            Please enter your new password below.
          </p>
        </div>

        <form className="space-y-6 flex-1 flex flex-col" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <Input label="New Password" type="password" placeholder="••••••••" id="new-password" />
            <button className="absolute right-4 top-1/2 translate-y-2 text-[#9dabb9] hover:text-white transition-colors" type="button">
              <span className="material-symbols-outlined text-[22px]">visibility</span>
            </button>
          </div>

          <div className="space-y-2">
            <Input label="Confirm New Password" type="password" placeholder="••••••••" id="confirm-password" />
            <button className="absolute right-4 top-1/2 translate-y-2 text-[#9dabb9] hover:text-white transition-colors" type="button">
              <span className="material-symbols-outlined text-[22px]">visibility</span>
            </button>
          </div>

          <div className="flex-1"></div>

          <div className="pb-10">
            <Button fullWidth size="lg">
              Update Password
            </Button>
            <p className="text-center text-[#9dabb9] text-sm mt-6">
              Having trouble? <span className="text-primary font-medium">Contact Support</span>
            </p>
          </div>
        </form>
      </main>
    </div>
  );
};
