import React from 'react';
import { Button } from '../components/Button';
import { Drawer } from '../components/Drawer';

export const InviteCode: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <div className="bg-background-dark min-h-screen">
      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Invite to Space"
      >
        <div className="flex flex-col items-center">
          <div className="flex flex-col items-center gap-6 mb-10">
            <div className="flex gap-4">
              <span className="text-white text-5xl font-bold tracking-widest">482</span>
              <span className="text-white text-5xl font-bold tracking-widest">910</span>
            </div>
            <p className="text-[#9dabb9] text-sm text-center max-w-[240px] leading-relaxed">
              Share this code with others to let them join your space.
            </p>
          </div>

          <div className="w-full flex flex-col gap-3">
            <Button fullWidth className="gap-2">
              <span className="material-symbols-outlined text-xl">content_copy</span>
              <span>Copy Code</span>
            </Button>
            <Button fullWidth variant="secondary" className="gap-2">
              <span className="material-symbols-outlined text-xl">ios_share</span>
              <span>Share Invite</span>
            </Button>
          </div>
          <div className="h-4"></div>
        </div>
      </Drawer>
    </div>
  );
};
