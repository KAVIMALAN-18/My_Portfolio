// src/components/ResumeModal.tsx
// Interactive PDF resume viewer modal allowing visitors to preview, open in a new tab, or download the PDF.

import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import { personal } from '../config/portfolio';

export default function ResumeModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[1000] p-4 sm:p-6 flex items-center justify-center bg-black/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.96, y: 18 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 18 }}
            onClick={(e) => e.stopPropagation()}
            className="studio-card rounded-3xl w-full max-w-4xl h-[88vh] flex flex-col overflow-hidden"
          >
            {/* Header Bar */}
            <div
              className="px-6 py-4 flex flex-wrap items-center justify-between gap-4"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: 'var(--accent-primary-soft)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <FileText size={18} />
                </div>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold" style={{ color: 'var(--text-main)' }}>
                    {personal.name} — Resume
                  </h3>
                  <p className="font-mono-label text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {personal.role.toUpperCase()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={personal.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-surface px-4 py-2 text-xs"
                >
                  <ExternalLink size={14} />
                  <span className="hidden sm:inline">Open in Tab</span>
                </a>

                <a
                  href={personal.resume}
                  download={personal.resumeFileName}
                  className="btn-accent px-4 py-2 text-xs"
                >
                  <Download size={14} />
                  <span>Download PDF</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                  }}
                  aria-label="Close resume viewer"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Embedded PDF Preview */}
            <div className="flex-1 bg-zinc-900 relative">
              <iframe
                src={`${personal.resume}#view=FitH`}
                title={`${personal.name} Resume`}
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

