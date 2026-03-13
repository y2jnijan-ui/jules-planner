import React from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Drawer } from '../components/Drawer';
import { BottomNav } from '../components/BottomNav';

export const PlanBudget: React.FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  return (
    <div className="bg-background-dark text-white font-display min-h-screen pb-40">
      <nav className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-1 cursor-pointer">
          <span className="material-symbols-outlined text-white">chevron_left</span>
          <span className="text-sm font-medium text-white">Back</span>
        </div>
        <h2 className="text-white text-base font-bold leading-tight tracking-tight">Plan Monthly Budget</h2>
        <div className="w-10"></div>
      </nav>

      <section className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-background-dark/40">
        <button className="p-2 hover:bg-white/5 rounded-full transition-colors active:scale-90 flex items-center justify-center">
          <span className="material-symbols-outlined text-white text-2xl">chevron_left</span>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-white text-lg font-bold tracking-tight">October 2023</span>
        </div>
        <button className="p-2 hover:bg-white/5 rounded-full transition-colors active:scale-90 flex items-center justify-center">
          <span className="material-symbols-outlined text-white text-2xl">chevron_right</span>
        </button>
      </section>

      <main className="px-4 pt-6 space-y-8">
        <section className="flex flex-col items-center gap-2">
          <label className="text-[#9dabb9] text-sm font-normal">Total Monthly Budget</label>
          <div className="relative flex items-center justify-center w-full max-w-xs">
            <span className="text-[32px] font-bold text-white mr-2">₹</span>
            <input
              className="bg-transparent border-none text-[40px] font-bold text-white p-0 w-full text-center focus:ring-0 placeholder:text-white/20"
              placeholder="0"
              type="number"
              defaultValue="85000"
            />
          </div>
          <div className="h-px w-24 bg-white/10 mt-1"></div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-white text-lg font-bold">Category Allocation</h3>
            <span className="text-[#9dabb9] text-sm font-medium">₹85,000 left</span>
          </div>

          <div className="space-y-4">
            {[
              { title: 'Fixed Costs', amount: '26000', items: [{ icon: 'home', name: 'Rent', val: '₹25,000' }, { icon: 'wifi', name: 'Internet', val: '₹1,000' }] },
              { title: 'Savings', amount: '15000', items: [{ icon: 'account_balance_wallet', name: 'Emergency Fund', val: '₹10,000' }] },
              { title: 'Lifestyle', amount: '12000', items: [] },
            ].map((cat, i) => (
              <div key={i} className="bg-[#1e262f] rounded-2xl p-4 border border-white/5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="bg-primary/20 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">JD</span>
                    <span className="text-white font-semibold">{cat.title}</span>
                  </div>
                  <div className="flex items-center bg-black/20 rounded-lg px-3 py-1.5">
                    <span className="text-xs text-[#9dabb9] mr-1">₹</span>
                    <input className="bg-transparent border-none p-0 text-sm font-bold text-white w-16 focus:ring-0" type="number" defaultValue={cat.amount} />
                  </div>
                </div>
                <div className="space-y-3">
                  {cat.items.map((item, j) => (
                    <div key={j} className="flex items-center justify-between bg-white/5 p-3 rounded-xl">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-[#9dabb9] text-xl">{item.icon}</span>
                        <span className="text-sm text-white font-medium">{item.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-white">{item.val}</span>
                    </div>
                  ))}
                  <button
                    onClick={() => setIsDrawerOpen(true)}
                    className="w-full py-2.5 rounded-xl flex items-center justify-center gap-2 text-primary text-sm font-semibold hover:bg-primary/5 transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">add</span>
                    Add Item
                  </button>
                </div>
              </div>
            ))}

            <button className="w-full py-6 rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-1 hover:bg-white/5 transition-colors">
              <span className="material-symbols-outlined text-[#9dabb9]">add_circle</span>
              <span className="text-[#9dabb9] text-sm font-medium">Add New Category</span>
            </button>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="px-4 pb-4">
          <Button fullWidth size="lg">
            Save Budget Plan
          </Button>
        </div>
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

      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Add Budget Item"
      >
        <div className="space-y-6">
          <div>
            <label className="text-xs font-semibold text-[#9dabb9] uppercase tracking-wider mb-2 block">Category</label>
            <div className="flex items-center gap-2 bg-white/5 px-4 py-3 rounded-xl border border-white/5">
              <span className="bg-primary/20 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">JD</span>
              <span className="text-white font-medium">Fixed Costs</span>
              <span className="material-symbols-outlined text-[#4b5563] ml-auto text-sm">lock</span>
            </div>
          </div>
          <Input label="Item Name" placeholder="e.g., Rent, Groceries" defaultValue="Rent" />
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#9dabb9] uppercase tracking-wider mb-2 block">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-white">₹</span>
              <Input type="number" defaultValue="25000" className="pl-9 text-xl font-bold" />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#9dabb9] uppercase tracking-wider mb-2 block">Notes</label>
            <textarea
              className="w-full bg-[#1e262f] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-[#4b5563] focus:border-primary transition-colors resize-none outline-none"
              placeholder="Add extra details..."
              rows={3}
            ></textarea>
          </div>
          <Button fullWidth size="lg" className="gap-2">
            <span className="material-symbols-outlined text-xl">add</span>
            Add Item
          </Button>
        </div>
      </Drawer>
    </div>
  );
};
