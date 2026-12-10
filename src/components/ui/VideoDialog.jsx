import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useSmoothScroll } from '../motion/SmoothScroll';
import './VideoDialog.css';

/**
 * Opt-in film player in a native <dialog> (focus trap + Escape built in).
 * The video only loads when the dialog opens, so mobile visitors choose
 * whether to spend the data.
 */
export function VideoDialog({ open, onClose, src, poster, title }) {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      lenis?.stop();
      videoRef.current?.play().catch(() => {});
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, lenis]);

  const handleClose = () => {
    videoRef.current?.pause();
    lenis?.start();
    onClose();
  };

  return (
    <dialog
      ref={ref}
      className="video-dialog"
      aria-label={title}
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === ref.current) handleClose();
      }}
    >
      <div className="video-dialog__frame">
        {open && (
          <video ref={videoRef} src={src} poster={poster} controls playsInline preload="metadata" />
        )}
      </div>
      <button type="button" className="video-dialog__close glass" onClick={handleClose} aria-label="Close video">
        <X size={20} aria-hidden="true" />
      </button>
    </dialog>
  );
}
