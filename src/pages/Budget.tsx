import React from 'react';
import { Button } from '../components/Button';
import { BottomNav } from '../components/BottomNav';

export const Budget: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-white font-display min-h-screen flex flex-col">
      <nav className="sticky top-0 z-50 bg-background-light dark:bg-background-dark/80 backdrop-blur-xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="material-symbols-outlined text-white cursor-pointer">chevron_left</span>
          <span className="text-sm font-medium text-white">Back</span>
        </div>
        <h2 className="text-white text-base font-bold leading-tight tracking-tight">Budget</h2>
        <div className="flex items-center">
          <button className="p-1">
            <span className="material-symbols-outlined text-white">more_horiz</span>
          </button>
        </div>
      </nav>

      <div className="flex items-center justify-between px-6 py-4 dark:bg-background-dark">
        <button className="p-2 hover:bg-white/5 rounded-full transition-colors active:scale-90">
          <span className="material-symbols-outlined text-white text-2xl">chevron_left</span>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-lg font-bold text-white tracking-tight">October 2023</span>
        </div>
        <button className="p-2 hover:bg-white/5 rounded-full transition-colors active:scale-90">
          <span className="material-symbols-outlined text-white text-2xl">chevron_right</span>
        </button>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center px-8 pb-32">
        <div className="text-center mb-10">
          <h1 className="text-white tracking-tight text-2xl font-bold mb-2">Start your budget journey</h1>
          <p className="text-[#9dabb9] text-sm font-normal">Plan smarter, live better.</p>
        </div>

        <div className="relative w-56 h-56 flex items-center justify-center rounded-full mb-8 before:content-[''] before:absolute before:inset-0 before:bg-primary/15 before:blur-[50px]">
          <div className="relative">
            <span className="material-symbols-outlined text-primary text-[110px] font-thin opacity-80" style={{ fontVariationSettings: "'wght' 200" }}>
              account_balance_wallet
            </span>
            <div className="absolute -top-1 -right-1 bg-primary p-2.5 rounded-2xl shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-white text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
            </div>
          </div>
        </div>

        <div className="text-center max-w-xs mb-10">
          <p className="text-white text-lg font-semibold mb-2">No budget items added yet</p>
          <p className="text-[#9dabb9] text-sm leading-relaxed">
            Set your monthly goals to stay on track and gain control over your financial life.
          </p>
        </div>

        <div className="w-full max-w-xs flex flex-col gap-3">
          <Button fullWidth size="lg" className="gap-2">
            <span className="material-symbols-outlined text-xl">add_circle</span>
            Add monthly budget
          </Button>
          <button className="w-full bg-white/5 text-white/30 font-semibold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-not-allowed" disabled>
            <span className="material-symbols-outlined text-xl">content_copy</span>
            Copy from previous month
          </button>
        </div>
      </main>

      <BottomNav
        activeId="budget"
        onItemClick={() => {}}
        items={[
          { id: 'home', icon: 'home', label: 'Home' },
          { id: 'budget', icon: 'account_balance', label: 'Budget', filled: true },
          { id: 'spends', icon: 'receipt_long', label: 'Spends' },
          { id: 'meal', icon: 'lunch_dining', label: 'Meal' },
        ]}
      />
    </div>
  );
};
