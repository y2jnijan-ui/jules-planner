import React from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export const Login: React.FC = () => {
  return (
    <div className="bg-[#0a0f18] text-white font-display min-h-screen flex flex-col px-8 pt-24 pb-10">
      <div className="w-full max-w-sm mx-auto mb-16 text-center">
        <div className="flex justify-center mb-4">
          <span className="material-symbols-outlined text-4xl text-primary">blur_on</span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-white">Jot</h1>
      </div>

      <div className="w-full max-w-sm mx-auto flex-1 flex flex-col pt-4">
        <div className="space-y-5">
          <Input label="Email Address" type="email" placeholder="email@example.com" id="email" />

          <div className="space-y-2">
            <div className="flex justify-between items-end px-1">
              <label className="text-[11px] font-medium uppercase tracking-[0.1em] text-text-muted" htmlFor="password">Password</label>
              <a className="text-text-muted text-[11px] font-medium hover:text-primary transition-colors uppercase tracking-wider" href="#">Forgot Password?</a>
            </div>
            <Input type="password" placeholder="••••••••" id="password" />
          </div>

          <div className="pt-4">
            <Button fullWidth size="lg" className="bg-primary text-[#0a0f18] hover:brightness-110">
              Sign In
            </Button>
          </div>

          <div className="flex items-center py-4">
            <div className="flex-1 border-t border-[#2d353f]/50"></div>
            <span className="px-3 text-[11px] text-text-muted uppercase tracking-widest font-medium">or</span>
            <div className="flex-1 border-t border-[#2d353f]/50"></div>
          </div>

          <button className="w-full bg-[#1a1f26]/40 border border-[#2d353f] hover:bg-[#1a1f26]/60 active:scale-[0.99] flex items-center justify-center gap-3 py-4 rounded-xl transition-all">
            <svg fill="none" height="18" viewBox="0 0 24 24" width="18" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335"></path>
            </svg>
            <span className="text-sm font-medium text-white/90">Sign in with Google</span>
          </button>
        </div>

        <div className="mt-auto pt-10 text-center">
          <p className="text-text-muted text-sm font-light">
            Don't have an account?
            <a className="text-primary font-semibold ml-1" href="#">Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
};
