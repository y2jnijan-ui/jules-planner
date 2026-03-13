import React, { useRef } from 'react';
import { useDialog, useModal, useOverlay, OverlayContainer, type AriaDialogProps } from 'react-aria';

interface DrawerProps extends AriaDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Drawer: React.FC<DrawerProps> = (props) => {
  const { isOpen, onClose, title, children } = props;

  const ref = useRef<HTMLDivElement>(null);
  const { overlayProps, underlayProps } = useOverlay(props, ref);
  const { modalProps } = useModal();
  const { dialogProps, titleProps } = useDialog(props, ref);

  if (!isOpen) return null;

  return (
    <OverlayContainer>
      <div
        {...underlayProps}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity"
      />
      <div
        className="fixed bottom-0 left-0 right-0 z-[70] transition-transform duration-300 transform translate-y-0"
      >
        <div
          {...overlayProps}
          {...dialogProps}
          {...modalProps}
          ref={ref}
          className="mx-auto max-w-md bg-[#1a242f] rounded-t-3xl border-t border-white/5 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] outline-none"
        >
          <div className="flex justify-center pt-3 pb-1" onClick={onClose}>
            <div className="w-10 h-1 bg-slate-600 rounded-full opacity-40 cursor-pointer"></div>
          </div>

          <div className="px-8 pt-4 pb-10 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 {...titleProps} className="text-white text-xl font-semibold">{title}</h2>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-lg text-[#9dabb9]">close</span>
              </button>
            </div>

            {children}
          </div>
        </div>
      </div>
    </OverlayContainer>
  );
};
