import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCw, X, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface InteractiveAbilityCardProps {
  compact?: boolean;
}

export const InteractiveAbilityCard: React.FC<InteractiveAbilityCardProps> = ({
  compact = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [sheen, setSheen] = useState({ x: 50, y: 50 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);

  const updateTiltFromClient = (clientX: number, clientY: number) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;
    const clampedX = Math.max(0, Math.min(1, px));
    const clampedY = Math.max(0, Math.min(1, py));
    setRotate({
      x: (0.5 - clampedY) * 18,
      y: (clampedX - 0.5) * 20,
    });
    setSheen({ x: clampedX * 100, y: clampedY * 100 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    updateTiltFromClient(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStart.current) {
      const dx = Math.abs(e.clientX - dragStart.current.x);
      const dy = Math.abs(e.clientY - dragStart.current.y);
      if (dx < 8 && dy < 8) {
        setIsFlipped((prev) => !prev);
      }
    }
    setIsDragging(false);
    dragStart.current = null;
  };

  const handlePointerLeave = () => {
    setIsDragging(false);
    dragStart.current = null;
    setRotate({ x: 0, y: 0 });
    setSheen({ x: 50, y: 50 });
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={cardRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        className={`perspective-1200 select-none touch-none cursor-grab active:cursor-grabbing ${
          compact ? 'w-[305px] sm:w-[335px] h-[465px]' : 'w-[320px] sm:w-[355px] h-[495px]'
        }`}
      >
        <div
          className="relative w-full h-full preserve-3d transition-transform duration-300 ease-out"
          style={{
            transform: `rotateX(${rotate.x}deg) rotateY(${
              rotate.y + (isFlipped ? 180 : 0)
            }deg)`,
            transitionDuration: isDragging ? '75ms' : '450ms',
          }}
        >
          {/* FRONT FACE */}
          <div className="absolute inset-0 backface-hidden rounded-3xl border border-white/15 bg-[#181514] text-[#EFECE8] p-5 flex flex-col justify-between shadow-[0_30px_70px_rgba(0,0,0,0.65)] overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 opacity-30 transition-opacity"
              style={{
                background: `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, rgba(239,236,232,0.22), transparent 55%)`,
              }}
            />
            <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-white/10" />

            <div className="relative z-10 flex items-center justify-between text-[10px] font-tech tracking-[0.14em] text-[#A69D96]">
              <span>ABILITY CARD</span>
              <span>AK · 2026</span>
            </div>

            <div className="relative z-10 my-3 rounded-2xl overflow-hidden border border-white/10 aspect-[4/4.2]">
              <img
                src={PROFILE.photoUrl}
                alt={PROFILE.name}
                draggable={false}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-tech text-white/85">
                <span>PARUL UNIVERSITY</span>
                <span>AI &amp; ML</span>
              </div>
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl font-bold tracking-tight text-[#EFECE8]">
                {PROFILE.name}
              </h3>
              <p className="mt-1 text-xs text-[#A69D96]">
                AI/ML &amp; Full-Stack Software Engineer
              </p>
              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-tech text-[#857878]">
                <span>MOVE OR DRAG TO TILT</span>
                <span className="inline-flex items-center gap-1 text-[#EFECE8]">
                  <RotateCw className="w-3 h-3" />
                  <span>TAP TO FLIP</span>
                </span>
              </div>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl border border-white/15 bg-[#181514] text-[#EFECE8] p-6 flex flex-col justify-between shadow-[0_30px_70px_rgba(0,0,0,0.65)] overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                background: `radial-gradient(circle at ${100 - sheen.x}% ${sheen.y}%, rgba(239,236,232,0.2), transparent 55%)`,
              }}
            />
            <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-white/10" />

            <div className="relative z-10">
              <div className="flex items-center justify-between text-[10px] font-tech tracking-[0.14em] text-[#A69D96] mb-3">
                <span>VERIFIED SPEC</span>
                <span>REVERSE</span>
              </div>

              <h4 className="text-xl font-bold tracking-tight text-[#EFECE8]">
                Core Capabilities
              </h4>

              <div className="mt-3 space-y-2.5 text-xs">
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                  <p className="font-tech text-[10px] text-[#A69D96] mb-1">
                    SYSTEMS BUILT
                  </p>
                  <p className="text-[#EFECE8] leading-relaxed">
                    SVA · Inkloom Sentinel · CAUSAL · DELEGATE-X · Brightloop · LIFE//OS
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                  <p className="font-tech text-[10px] text-[#A69D96] mb-1">
                    STACK
                  </p>
                  <p className="text-[#EFECE8] leading-relaxed">
                    Python · TypeScript · Next.js · React · FastAPI · PostgreSQL · Docker
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                  <p className="font-tech text-[10px] text-[#A69D96] mb-1">
                    CREDENTIALS
                  </p>
                  <ul className="text-[#A69D96] space-y-1">
                    <li className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3 h-3 text-[#EFECE8] shrink-0" />
                      <span>Google Cloud Gen AI Academy APAC 2026</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3 h-3 text-[#EFECE8] shrink-0" />
                      <span>Red Hat System Administration</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3 h-3 text-[#EFECE8] shrink-0" />
                      <span>Certiport IT Specialist (AI &amp; HTML/CSS)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between">
              <div
                className="flex items-center gap-2"
                onPointerUp={(e) => e.stopPropagation()}
              >
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-full bg-white/[0.06] border border-white/10 text-[#EFECE8] hover:border-white/30"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-full bg-white/[0.06] border border-white/10 text-[#EFECE8] hover:border-white/30"
                >
                  <LinkedInIcon className="w-3.5 h-3.5" />
                </a>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-tech text-[#A69D96]">
                <RotateCw className="w-3 h-3" />
                <span>TAP TO FLIP BACK</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs font-tech text-[var(--ink-muted)] text-center">
        Move across the card · Tilt or drag it · Tap to flip
      </p>
    </div>
  );
};

export const AbilityCardModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col items-center"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close ability card"
              className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-tech text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Close</span>
            </button>
            <InteractiveAbilityCard compact />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
