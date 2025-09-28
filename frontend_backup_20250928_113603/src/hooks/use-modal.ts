import { useState, useCallback, useRef, useEffect } from 'react';

interface UseModalOptions<T> {
  isOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  onConfirm?: (data?: T) => void | Promise<void>;
  onCancel?: () => void;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}

interface UseModalReturn<T> {
  isOpen: boolean;
  data: T | null;
  open: (data?: T) => void;
  close: () => void;
  confirm: (data?: T) => void;
  cancel: () => void;
  Modal: React.FC<{
    children: React.ReactNode;
    className?: string;
    overlayClassName?: string;
    contentClassName?: string;
    showCloseButton?: boolean;
  }>;
}

export function useModal<T = any>(
  options: UseModalOptions<T> = {}
): UseModalReturn<T> {
  const {
    isOpen: initialIsOpen = false,
    onOpen,
    onClose,
    onConfirm,
    onCancel,
    closeOnOverlayClick = true,
    closeOnEscape = true,
  } = options;

  const [isOpen, setIsOpen] = useState(initialIsOpen);
  const [data, setData] = useState<T | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const open = useCallback(
    (modalData?: T) => {
      setData(modalData || null);
      setIsOpen(true);
      if (onOpen) onOpen();
      document.body.style.overflow = 'hidden';
    },
    [onOpen]
  );

  const close = useCallback(() => {
    setIsOpen(false);
    if (onClose) onClose();
    document.body.style.overflow = '';
    // Small delay to allow animations to complete
    setTimeout(() => setData(null), 300);
  }, [onClose]);

  const confirm = useCallback(
    (confirmData?: T) => {
      if (onConfirm) {
        const result = onConfirm(confirmData || data);
        if (result instanceof Promise) {
          result.then(() => close()).catch(console.error);
        } else {
          close();
        }
      } else {
        close();
      }
    },
    [onConfirm, close, data]
  );

  const cancel = useCallback(() => {
    if (onCancel) {
      onCancel();
    }
    close();
  }, [onCancel, close]);

  // Handle escape key
  useEffect(() => {
    if (!closeOnEscape || !isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [closeOnEscape, isOpen, close]);

  // Handle overlay click
  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (
        closeOnOverlayClick &&
        modalRef.current &&
        !modalRef.current.contains(e.target as Node)
      ) {
        close();
      }
    },
    [closeOnOverlayClick, close]
  );

  // Clean up body styles on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Modal component
  const Modal: React.FC<{
    children: React.ReactNode;
    className?: string;
    overlayClassName?: string;
    contentClassName?: string;
    showCloseButton?: boolean;
  }> = useCallback(
    ({
      children,
      className = '',
      overlayClassName = '',
      contentClassName = '',
      showCloseButton = true,
    }) => {
      if (!isOpen) return null;

      return (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 transition-opacity ${
            isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          } ${overlayClassName}`}
          onClick={handleOverlayClick}
        >
          <div
            ref={modalRef}
            className={`relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto transition-all transform ${
              isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            } ${className}`}
            onClick={(e) => e.stopPropagation()}
          >
            {showCloseButton && (
              <button
                onClick={close}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                aria-label="Close modal"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
            <div className={contentClassName}>{children}</div>
          </div>
        </div>
      );
    },
    [isOpen, handleOverlayClick, close]
  );

  return {
    isOpen,
    data,
    open,
    close,
    confirm,
    cancel,
    Modal,
  };
}

export default useModal;
