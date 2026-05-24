/**
 * ClientBaseLayout — templates-client-base.html
 * Extends BaseLayout for client / client_staff roles.
 * Adds the client message drawer slot (no global search in topbar right).
 */
import React from 'react';
import { BaseLayout, BaseLayoutProps } from './AppLayout';
import { MessageCircle, X } from 'lucide-react';

// ─── Client Message Drawer ─────────────────────────────────────────────────

interface MessageDrawerProps {
  open: boolean;
  onClose: () => void;
}

const ClientMessageDrawer: React.FC<MessageDrawerProps> = ({ open, onClose }) => (
  <>
    {open && (
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
        aria-hidden="true"
      />
    )}
    <aside className={[
      'fixed top-0 right-0 h-full w-[320px] bg-white shadow-xl z-50',
      'flex flex-col border-l border-gray-200',
      'transition-transform duration-250',
      open ? 'translate-x-0' : 'translate-x-full',
    ].join(' ')}>
      <div className="flex items-center justify-between px-4 h-[40px] border-b border-gray-200">
        <div className="flex items-center gap-2 text-[12px] font-semibold text-gray-700">
          <MessageCircle size={14} />
          Messages
        </div>
        <button
          onClick={onClose}
          className="flex items-center justify-center w-6 h-6 rounded
            text-gray-400 hover:bg-gray-100 transition-colors"
        >
          <X size={13} />
        </button>
      </div>
      <div className="flex-1 p-4 text-[12px] text-gray-400 flex items-center justify-center">
        No messages yet.
      </div>
    </aside>
  </>
);

// ─── ClientBaseLayout ──────────────────────────────────────────────────────

interface ClientBaseLayoutProps extends BaseLayoutProps {
  showMessageDrawer?: boolean;
}

export const ClientBaseLayout: React.FC<ClientBaseLayoutProps> = ({
  topbar,
  children,
  mainClass = '',
  showMessageDrawer = false,
}) => {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  return (
    <>
      <BaseLayout topbar={topbar} mainClass={mainClass}>
        {/* Optional client message strip (above page content) */}
        {showMessageDrawer && (
          <div className="px-5 py-1.5 bg-blue-50 border-b border-blue-200
            flex items-center justify-between">
            <span className="text-[11px] text-blue-700 font-medium">
              You have unread messages from your service team.
            </span>
            <button
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold
                text-blue-700 hover:text-blue-900 transition-colors"
            >
              <MessageCircle size={12} /> Open
            </button>
          </div>
        )}

        {children}
      </BaseLayout>

      {/* Client message drawer (outside main) */}
      <ClientMessageDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
};