import React from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export const ResetPassword: React.FC = () => {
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
          <h1 className="text-3xl font-bold tracking-tight text-white mb-3">Reset Password</h1>
          <p className="text-[#9dabb9] text-base leading-relaxed max-w-[280px]">
            Enter your email address to receive a password reset link.
          </p>
        </div>

        <form className="space-y-6 flex-1 flex flex-col" onSubmit={(e) => e.preventDefault()}>
          <Input label="Email Address" type="email" placeholder="e.g. alex@example.com" id="email" />

          <div className="flex-1"></div>

          <div className="pb-10">
            <Button fullWidth size="lg">
              Send Reset Link
            </Button>
            <p className="text-center text-[#9dabb9] text-sm mt-6">
              Can't access your email? <span className="text-primary font-medium">Contact Support</span>
            </p>
          </div>
        </form>
      </main>
    </div>
  );
};
