import React from 'react';
import { BottomNav } from '../components/BottomNav';

export const HomeWelcome: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white min-h-screen pb-24 font-display">
      <div className="p-8 pt-12 text-center">
        <div className="inline-flex items-center justify-center size-16 bg-primary/10 rounded-full mb-6">
          <span className="material-symbols-outlined text-primary text-4xl">celebration</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Your Space is Ready!</h1>
        <p className="text-slate-500 dark:text-[#9dabb9] text-base max-w-[280px] mx-auto">
          Let's get everything set up for your personalized lifestyle experience.
        </p>
      </div>

      <div className="px-6 flex flex-col gap-4">
        {[
          { icon: 'account_balance_wallet', title: 'Set Monthly Budget', desc: 'Define your financial limits and track your savings goals.', color: 'text-primary', bg: 'bg-primary/10' },
          { icon: 'cooking', title: 'Plan Your First Meal', desc: 'Create your weekly menu and organize your groceries.', color: 'text-orange-500', bg: 'bg-orange-500/10' },
          { icon: 'credit_card', title: 'Log Your Spending', desc: 'Start tracking your daily expenses to see where it goes.', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
        ].map((item, i) => (
          <button key={i} className="flex items-center gap-5 w-full text-left p-6 rounded-2xl bg-white dark:bg-[#1a242f] border border-slate-100 dark:border-slate-800/50 shadow-sm active:scale-[0.98] transition-transform">
            <div className={`flex-shrink-0 size-14 rounded-xl ${item.bg} flex items-center justify-center`}>
              <span className={`material-symbols-outlined ${item.color} text-3xl`}>{item.icon}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{item.title}</h3>
              <p className="text-sm text-slate-500 dark:text-[#9dabb9] leading-tight">{item.desc}</p>
            </div>
            <span className="material-symbols-outlined text-slate-300 dark:text-slate-700">chevron_right</span>
          </button>
        ))}
      </div>

      <div className="p-8 text-center">
        <button className="text-slate-400 dark:text-slate-500 text-sm font-medium hover:text-primary transition-colors">
          Skip for now, show me my dashboard
        </button>
      </div>

      <BottomNav
        activeId="home"
        onItemClick={() => {}}
        items={[
          { id: 'home', icon: 'home', label: 'Home', filled: true },
          { id: 'budget', icon: 'analytics', label: 'Budget' },
          { id: 'spends', icon: 'payments', label: 'Spends' },
          { id: 'meal', icon: 'restaurant_menu', label: 'Meal' },
        ]}
      />
    </div>
  );
};
