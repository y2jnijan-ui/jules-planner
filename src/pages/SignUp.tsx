import React from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export const SignUp: React.FC = () => {
  return (
    <div className="bg-background-dark text-white font-display min-h-screen flex flex-col">
      <nav className="sticky top-0 z-50 px-4 py-6 flex items-center">
        <button className="flex items-center gap-1 group">
          <span className="material-symbols-outlined text-white/70 group-active:text-white transition-colors">chevron_left</span>
          <span className="text-sm font-medium text-white/70 group-active:text-white transition-colors">Back</span>
        </button>
      </nav>

      <main className="flex-1 px-8 pt-4 pb-12 flex flex-col max-w-md mx-auto w-full">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Create Account</h1>
          <p className="text-[#9dabb9] text-sm leading-relaxed">
            Join our minimalist community to track spending, plan meals, and master your budget.
          </p>
        </header>

        <form className="space-y-5 flex-1" onSubmit={(e) => e.preventDefault()}>
          <Input label="Full Name" placeholder="Enter your name" id="full-name" />
          <Input label="Email Address" type="email" placeholder="hello@example.com" id="email" />

          <div className="space-y-1.5">
            <label className="block text-[13px] font-medium text-[#9dabb9] ml-1" htmlFor="password">Password</label>
            <div className="relative">
              <Input placeholder="Create a password" type="password" id="password" />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9dabb9]" type="button">
                <span className="material-symbols-outlined text-xl">visibility</span>
              </button>
            </div>
          </div>

          <Input label="Confirm Password" type="password" placeholder="Repeat your password" id="confirm-password" />

          <p className="text-[11px] text-[#9dabb9]/60 px-1 pt-2 leading-tight">
            By creating an account, you agree to our <span className="text-primary/80">Terms of Service</span> and <span className="text-primary/80">Privacy Policy</span>.
          </p>

          <div className="pt-6">
            <Button fullWidth size="lg" type="submit">
              Create Account
            </Button>
          </div>
        </form>

        <footer className="mt-10 mb-4 text-center">
          <p className="text-[#9dabb9] text-sm">
            Already have an account?
            <a className="text-primary font-semibold ml-1" href="#">Log In</a>
          </p>
        </footer>
      </main>
    </div>
  );
};
