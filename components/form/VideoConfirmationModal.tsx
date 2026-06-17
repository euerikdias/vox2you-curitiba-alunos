'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { X } from 'lucide-react';

interface VideoConfirmationModalProps {
  open: boolean;
  onClose: () => void;
}

const VIDEOS = [
  { id: 'zb9YgeKgAKQ', title: 'Depoimento de aluno Vox2you 1' },
  { id: '0vuRV_5h6fA', title: 'Depoimento de aluno Vox2you 2' },
  { id: 'Dyh2AqxRNHQ', title: 'Depoimento de aluno Vox2you 3' },
  { id: 'uuqoJsibKpI', title: 'Depoimento de aluno Vox2you 4' },
] as const;

export function VideoConfirmationModal({
  open,
  onClose,
}: VideoConfirmationModalProps) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl md:p-8"
          >
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="absolute right-4 top-4 rounded-full p-2 text-black/50 transition hover:bg-brand-light hover:text-black"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center">
              <h3 className="text-2xl font-extrabold text-black md:text-3xl">
                🎉 Cadastro realizado com sucesso!
              </h3>
              <p className="mx-auto mt-3 mb-6 max-w-xl text-gray-600">
                Em alguns minutos um consultor entrará em contato com você.
                Enquanto isso, veja como foi a experiência de nossos alunos:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {VIDEOS.map((v) => (
                <div
                  key={v.id}
                  className="relative aspect-video w-full overflow-hidden rounded-xl bg-black"
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${v.id}`}
                    title={v.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              ))}
            </div>

            <p className="mt-6 text-center text-sm text-gray-500">
              Você também pode fechar este aviso e aguardar o nosso contato pelo
              WhatsApp.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
