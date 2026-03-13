import React from 'react';
import { Card } from '../components/Card';
import { BottomNav } from '../components/BottomNav';

export const Home: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white min-h-screen pb-24 font-display">
      <div className="relative flex h-auto w-full flex-col group/design-root overflow-x-hidden">
        <div className="flex items-center p-6 pb-2 justify-between">
          <div className="flex flex-col">
            <p className="text-slate-500 dark:text-[#9dabb9] text-sm font-medium">Monday, Oct 24</p>
            <h2 className="text-slate-900 dark:text-white text-2xl font-bold leading-tight tracking-tight">Overview</h2>
          </div>
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800">
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">person</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <Card padding="none" className="overflow-hidden">
          <div className="p-6 flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 dark:text-[#9dabb9] text-xs font-semibold uppercase tracking-wider mb-1">Today's Spending</p>
                <p className="text-slate-900 dark:text-white text-3xl font-bold leading-tight">₹3,450.50</p>
              </div>
              <div className="bg-primary/10 p-2 rounded-lg">
                <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 flex-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-2/3 rounded-full"></div>
              </div>
              <p className="text-slate-400 dark:text-[#9dabb9] text-xs font-medium">65% of daily limit</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="px-6 pt-4 pb-2">
        <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Lifestyle</h3>
      </div>

      <div className="p-4 pt-2">
        <Card padding="md" className="flex items-stretch justify-between gap-4">
          <div className="flex flex-[2_2_0px] flex-col justify-between py-1">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary text-sm">restaurant</span>
                <p className="text-slate-500 dark:text-[#9dabb9] text-xs font-semibold uppercase tracking-wider">Next Meal: Lunch</p>
              </div>
              <p className="text-slate-900 dark:text-white text-lg font-bold leading-tight">Quinoa & Avocado Salad</p>
            </div>
            <button className="mt-4 flex min-w-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-slate-100 dark:bg-[#283039] text-slate-700 dark:text-white text-sm font-semibold transition-colors hover:bg-slate-200 dark:hover:bg-slate-700">
              <span className="truncate">Full Plan</span>
            </button>
          </div>
          <div
            className="w-28 h-28 bg-center bg-no-repeat bg-cover rounded-xl"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC5sS5z0D8aHqp05fIsuDM8mPvorFjR_CzFQnoXXfMZZedCkUJK38MXLJGVW_G7skpXxrMZ2oWHb_ZAzKCRMYea54KXk3tfb2onn3iW5Q8Ja597CMmCF5YYRHIxxThrisxIU37Q0spgAMR4AiF0Tei9vTOXKQZiZAJOfr7TvQS8s0H5TnEvlWmYGdEiFoekFgxlsCzuPqVrVHFGwauFcB1Sr92dgCkxPUU936HVe36SZjTvvdErwT4KpTXzyXeJHPlSTWsQvYYJtJLr")' }}
          ></div>
        </Card>
      </div>

      <div className="px-6 pt-4">
        <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Finances</h3>
      </div>

      <div className="p-4 pt-2">
        <Card className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <p className="text-slate-900 dark:text-white text-base font-bold leading-normal">Monthly Budget</p>
              <p className="text-slate-500 dark:text-[#9dabb9] text-sm font-normal">75% of your budget remaining</p>
            </div>
            <div className="relative size-12 flex items-center justify-center">
              <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                <circle className="stroke-slate-100 dark:stroke-slate-800" cx="18" cy="18" fill="none" r="16" strokeWidth="3"></circle>
                <circle className="stroke-primary" cx="18" cy="18" fill="none" r="16" strokeDasharray="100" strokeDashoffset="25" strokeLinecap="round" strokeWidth="3"></circle>
              </svg>
              <span className="absolute text-[10px] font-bold text-primary">75%</span>
            </div>
          </div>
          <div className="flex justify-between items-end border-t border-slate-50 dark:border-slate-800 pt-3">
            <div className="flex flex-col">
              <p className="text-slate-400 dark:text-[#9dabb9] text-[10px] font-semibold uppercase tracking-wider">Remaining</p>
              <p className="text-slate-900 dark:text-white text-lg font-bold leading-none">₹1,25,000.00</p>
            </div>
            <span className="px-2 py-1 rounded bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-tight">On Track</span>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-4 p-4">
        <Card padding="md">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary text-lg">savings</span>
            <p className="text-slate-500 dark:text-[#9dabb9] text-xs font-semibold uppercase tracking-wider">Savings</p>
          </div>
          <p className="text-slate-900 dark:text-white text-xl font-bold">₹10,24,450</p>
        </Card>
        <Card padding="md">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary text-lg">bolt</span>
            <p className="text-slate-500 dark:text-[#9dabb9] text-xs font-semibold uppercase tracking-wider">Streaks</p>
          </div>
          <p className="text-slate-900 dark:text-white text-xl font-bold">14 Days</p>
        </Card>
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
