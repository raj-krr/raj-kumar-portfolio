import { useEffect, useRef, useState } from 'react';

export default function BackgroundShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, currentX: 0, currentY: 0 });
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Initial mouse center position
    mouseRef.current.x = window.innerWidth / 2;
    mouseRef.current.y = window.innerHeight / 2;
    mouseRef.current.currentX = window.innerWidth / 2;
    mouseRef.current.currentY = window.innerHeight / 2;

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const draw = () => {
      const mouse = mouseRef.current;
      
      // Interpolate mouse coordinates for a smooth follow-elastic effect
      mouse.currentX += (mouse.x - mouse.currentX) * 0.08;
      mouse.currentY += (mouse.y - mouse.currentY) * 0.08;

      canvas.width = dimensions.width;
      canvas.height = dimensions.height;

      // Base background: check theme dynamically on each frame
      const isDark = document.documentElement.classList.contains('dark');
      ctx.fillStyle = isDark ? '#0b0c10' : '#f4f4f5';
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);

      // Radial spotlight following mouse: subtle blue/cyan glow fading out
      const radius = Math.min(dimensions.width, dimensions.height) * 0.8;
      const gradient = ctx.createRadialGradient(
        mouse.currentX, 
        mouse.currentY, 
        0, 
        mouse.currentX, 
        mouse.currentY, 
        radius
      );

      // Blueprint glow blend - cyan highlights in dark mode, blueprint blue in light mode
      if (isDark) {
        gradient.addColorStop(0, 'rgba(56, 189, 248, 0.1)');
        gradient.addColorStop(0.3, 'rgba(56, 189, 248, 0.03)');
        gradient.addColorStop(1, 'rgba(11, 12, 16, 0)');
      } else {
        gradient.addColorStop(0, 'rgba(43, 89, 195, 0.07)');
        gradient.addColorStop(0.3, 'rgba(43, 89, 195, 0.03)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [dimensions]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
      id="shader-bg-canvas"
    />
  );
}
