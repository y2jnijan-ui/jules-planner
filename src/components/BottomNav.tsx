import React from 'react';

interface NavItem {
  icon: string;
  label: string;
  id: string;
  filled?: boolean;
}

interface BottomNavProps {
  items: NavItem[];
  activeId: string;
  onItemClick: (id: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  items,
  activeId,
  onItemClick,
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 glass-nav h-20 flex items-center justify-around px-6 z-50 bg-[#101922]/80 backdrop-blur-xl border-t border-white/5">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onItemClick(item.id)}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeId === item.id ? 'text-primary' : 'text-[#9dabb9]'
          }`}
        >
          <span
            className="material-symbols-outlined text-[28px]"
            style={{
              fontVariationSettings: `'FILL' ${activeId === item.id || item.filled ? 1 : 0}`
            }}
          >
            {item.icon}
          </span>
          <span className={`text-[10px] ${activeId === item.id ? 'font-bold' : 'font-medium'}`}>
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
};
