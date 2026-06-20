import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface ProfileCardProps {
  isDarkMode: boolean;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ isDarkMode }) => {
  // Motion values for tracking cursor relative coordinates
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Rotate transformations for cursor-tracking 3D tilt
  const rotateX = useTransform(y, [0, 1], [22, -22]);
  const rotateY = useTransform(x, [0, 1], [-22, 22]);

  const springRotateX = useSpring(rotateX, { stiffness: 250, damping: 15 });
  const springRotateY = useSpring(rotateY, { stiffness: 250, damping: 15 });

  // Spin-on-click interactive momentum logic
  const clickRotateY = useMotionValue(0);
  const spinVelocity = React.useRef(0);
  const spinAngle = React.useRef(0);
  const isSpinning = React.useRef(false);
  const animFrameRef = React.useRef<number | null>(null);

  // Combine tilt rotation and spin rotation
  const combinedRotateY = useTransform(
    [springRotateY, clickRotateY],
    ([hoverY, clickY]) => (hoverY as number) + (clickY as number)
  );

  // Cancel any active animation frame on unmount
  React.useEffect(() => {
    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  const handleCardClick = () => {
    // Add dynamic velocity. Multiple clicks stack the spin momentum!
    spinVelocity.current = Math.min(spinVelocity.current + 25, 75);

    if (!isSpinning.current) {
      isSpinning.current = true;
      const animateSpin = () => {
        spinAngle.current += spinVelocity.current;
        clickRotateY.set(spinAngle.current);

        // Apply smooth deceleration (friction)
        spinVelocity.current *= 0.965;

        // Stop the loop when velocity becomes negligible
        if (Math.abs(spinVelocity.current) < 0.05) {
          spinVelocity.current = 0;
          isSpinning.current = false;
          animFrameRef.current = null;
        } else {
          animFrameRef.current = requestAnimationFrame(animateSpin);
        }
      };
      animFrameRef.current = requestAnimationFrame(animateSpin);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const xVal = e.clientX - rect.left;
    const yVal = e.clientY - rect.top;

    x.set(xVal / width);
    y.set(yVal / height);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div
      style={{ perspective: 800 }}
      className="w-full max-w-[280px] sm:max-w-[320px] aspect-square mx-auto flex items-center justify-center select-none"
    >
      <motion.div
        onClick={handleCardClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.94 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        style={{
          rotateX: springRotateX,
          rotateY: combinedRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full relative cursor-pointer"
      >
        <motion.div
          animate={{ rotateY: isDarkMode ? 180 : 0 }}
          transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
          className="w-full h-full relative"
        >
          {/* FRONT FACE: Light Theme blueprint avatar card */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl border border-primary/15 bg-white p-3 shadow-[0_8px_30px_rgba(43,89,195,0.06)] flex items-center justify-center"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'translateZ(1px)',
            }}
          >
            <div className="w-full h-full rounded-xl overflow-hidden bg-[#f0f5fc] border border-primary/10 relative">
              <img
                src="/avatar_light.png"
                alt="Raj Kumar Light Avatar"
                className="w-full h-full object-cover pointer-events-none"
              />
              {/* Subtle blueprint grid overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(43,89,195,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(43,89,195,0.06)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            </div>
          </div>

          {/* BACK FACE: Dark Theme neon avatar card */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl border border-primary/20 bg-zinc-950 p-3 shadow-[0_8px_30px_rgba(0,0,0,0.4)] flex items-center justify-center"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg) translateZ(1px)',
            }}
          >
            <div className="w-full h-full rounded-xl overflow-hidden bg-zinc-900 border border-primary/25 relative">
              <img
                src="/avatar_dark.png"
                alt="Raj Kumar Dark Avatar"
                className="w-full h-full object-cover pointer-events-none"
              />
              {/* Neon grid overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.06)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProfileCard;
