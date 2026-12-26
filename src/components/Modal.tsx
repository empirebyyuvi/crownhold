import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Icon, type IconName } from './icons';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: IconName;
  children: ReactNode;
  maxWidthClass?: string;
  dismissible?: boolean;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  icon,
  children,
  maxWidthClass = 'max-w-2xl',
  dismissible = true,
}: ModalProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      const box = boxRef.current;
      if (!box) return;
      const first = box.querySelector<HTMLElement>('[data-autofocus]') ??
        box.querySelector<HTMLElement>(FOCUSABLE) ??
        box;
      first.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && dismissible) {
        e.preventDefault();
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab') return;
      const box = boxRef.current;
      if (!box) return;
      const nodes = Array.from(box.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      );
      if (nodes.length === 0) {
        e.preventDefault();
        box.focus();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && (document.activeElement === first || !box.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown, true);
      document.body.style.overflow = prevOverflow;
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [open, dismissible]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-5 backdrop-blur-[2px] fade-in"
      onMouseDown={(e) => {
        if (dismissible && e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`panel modal-pop flex max-h-[92vh] w-full flex-col overflow-hidden outline-none ${maxWidthClass}`}
      >
        <div
          className="flex items-start justify-between gap-3 border-b px-5 py-4"
          style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            {icon && (
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                style={{
                  background: 'var(--surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--gold-deep)',
                }}
              >
                <Icon name={icon} size={26} />
              </span>
            )}
            <div className="min-w-0">
              <h2 id={titleId} className="font-royal text-lg sm:text-xl font-bold leading-tight">
                {title}
              </h2>
              {subtitle && (
                <p className="mt-0.5 text-xs sm:text-sm text-muted-c leading-snug">{subtitle}</p>
              )}
            </div>
          </div>
          {dismissible && (
            <button
              type="button"
              className="btn btn-ghost h-9 w-9 shrink-0 !p-0 rounded-lg"
              onClick={onClose}
              aria-label="Close dialog"
            >
              <Icon name="close" size={20} />
            </button>
          )}
        </div>
        <div className="royal-scroll overflow-y-auto p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
