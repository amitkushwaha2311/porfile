import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_DOORS } from '../data/portfolioData';

interface SkillDoorsProps {
  onEnterDoor: (doorId: string) => void;
}

export const SkillDoors: React.FC<SkillDoorsProps> = ({ onEnterDoor }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [openingDoorId, setOpeningDoorId] = useState<string | null>(null);
  const [hoveredDoorId, setHoveredDoorId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const dragState = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      active: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.2;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopMouseDrag = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  const handleDoorClick = (doorId: string) => {
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    if (openingDoorId) return;
    setOpeningDoorId(doorId);
    // Let the 3D door swing open before entering the dedicated discipline page
    setTimeout(() => {
      onEnterDoor(doorId);
      setOpeningDoorId(null);
    }, 520);
  };

  return (
    <section
      id="work"
      className="relative pt-24 pb-14 sm:pt-32 sm:pb-20 ambient-wall border-t border-[var(--border-hairline)] overflow-x-clip"
    >
      {/* Centered Heading matching f_15.jpg */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10 text-center mb-12 sm:mb-16">
        <h2 className="text-4xl sm:text-6xl lg:text-[66px] font-bold tracking-[-0.03em] leading-[1.04] text-[var(--ink-primary)]">
          Magic happens behind the doors
        </h2>
      </div>

      {/* 5-Door Horizontal Architectural Wall (4 visible on desktop, swipe/scroll to 5th) */}
      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-10">
        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopMouseDrag}
          onMouseLeave={stopMouseDrag}
          style={{ touchAction: 'pan-x pan-y' }}
          className={`flex items-end gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory pb-2 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {SKILL_DOORS.map((door) => {
            const isOpening = openingDoorId === door.id;
            const isHovered = hoveredDoorId === door.id;

            return (
              <div
                key={door.id}
                className="snap-center shrink-0 w-[235px] sm:w-[260px] lg:w-[295px]"
              >
                <button
                  type="button"
                  onClick={() => handleDoorClick(door.id)}
                  onMouseEnter={() => setHoveredDoorId(door.id)}
                  onMouseLeave={() => setHoveredDoorId(null)}
                  aria-label={`Enter ${door.title}`}
                  className="group relative w-full h-[400px] sm:h-[440px] lg:h-[465px] cursor-pointer focus:outline-none block"
                >
                  {/* Outer Arched Door Frame */}
                  <div className="w-full h-full rounded-t-[160px] rounded-b-[2px] p-[9px] bg-[#25211F] border border-white/10 shadow-[0_28px_60px_rgba(0,0,0,0.65)] perspective-1200">
                    {/* Pitch-black interior behind door (revealed as door swings open) */}
                    <div className="relative w-full h-full rounded-t-[151px] overflow-hidden bg-[#040303]">
                      {/* Subtle atmospheric floor/interior shadow */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 45%, rgba(223, 197, 137, 0.08), rgba(4, 3, 3, 0.98) 70%)',
                        }}
                      />

                      {/* 3D Swingable Door Leaf */}
                      <motion.div
                        animate={{
                          rotateY: isOpening ? -74 : isHovered ? -11 : 0,
                        }}
                        transition={{
                          duration: isOpening ? 0.5 : 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          transformOrigin: 'left center',
                          backgroundColor: door.doorColor,
                        }}
                        className="relative w-full h-full rounded-t-[151px] door-fluting border-r border-black/50 flex flex-col items-center justify-between py-16 px-4 shadow-2xl"
                      >
                        {/* Brushed Brass Nameplate */}
                        <div className="mt-8 w-full max-w-[168px] px-3 py-2.5 rounded-[2px] bg-gradient-to-b from-[#E0C78B] via-[#C3A463] to-[#987B42] border border-[#F0DCA8]/60 shadow-[0_4px_12px_rgba(0,0,0,0.45)] text-center">
                          <span className="block text-[11px] font-bold tracking-[0.12em] leading-snug text-[#231B0E] whitespace-pre-line">
                            {door.plateLabel}
                          </span>
                        </div>

                        {/* Brass Lever Handle & Keyhole */}
                        <div className="w-full flex justify-end pr-2.5 mt-4 mb-auto">
                          <div className="flex flex-col items-end gap-2.5">
                            <div className="flex items-center">
                              <motion.div
                                animate={{ rotate: isHovered || isOpening ? -14 : 0 }}
                                transition={{ duration: 0.25 }}
                                style={{ transformOrigin: 'right center' }}
                                className="w-10 h-2 rounded-full bg-gradient-to-b from-[#E5CB8D] to-[#94763E] shadow-md"
                              />
                              <div className="w-3.5 h-3.5 -ml-1 rounded-full bg-gradient-to-b from-[#DFC589] to-[#8C6E38] border border-black/30" />
                            </div>
                            <div className="w-3 h-4.5 mr-0.5 rounded-full bg-gradient-to-b from-[#D4B879] to-[#876934] flex items-center justify-center">
                              <div className="w-1 h-2.5 rounded-full bg-[#1C150C]" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Architectural Baseboard Molding */}
        <div className="h-3.5 w-full bg-gradient-to-b from-[#2A2522] to-[#12100F] border-t border-white/10" />
      </div>
    </section>
  );
};
