import { useEffect, useRef, useState } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Edge {
  a: number;
  b: number;
}

export default function ThreeDWireframe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const mouseCanvasRef = useRef({ x: -1000, y: -1000, active: false });
  const scrollYRef = useRef(0);
  const [dimensions, setDimensions] = useState({ width: 400, height: 400 });

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth || 400,
          height: containerRef.current.clientHeight || 400,
        });
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Mouse movement tracker
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseRef.current.targetX = (e.clientX / innerWidth) * 2 - 1;
      mouseRef.current.targetY = -(e.clientY / innerHeight) * 2 + 1;

      // Track canvas-relative mouse coordinates for interactive displacement
      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        mouseCanvasRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      }
    };

    const handleMouseLeave = () => {
      mouseCanvasRef.current.active = false;
    };

    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // --- Geodesic Sphere Geometry (Frequency 2) ---
    // 12 base icosahedron vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const baseVertices: Point3D[] = [
      { x: -1, y: phi, z: 0 },
      { x: 1, y: phi, z: 0 },
      { x: -1, y: -phi, z: 0 },
      { x: 1, y: -phi, z: 0 },
      { x: 0, y: -1, z: phi },
      { x: 0, y: 1, z: phi },
      { x: 0, y: -1, z: -phi },
      { x: 0, y: 1, z: -phi },
      { x: phi, y: 0, z: -1 },
      { x: phi, y: 0, z: 1 },
      { x: -phi, y: 0, z: -1 },
      { x: -phi, y: 0, z: 1 },
    ];

    // Normalize base vertices
    const normalize = (p: Point3D): Point3D => {
      const len = Math.sqrt(p.x * p.x + p.y * p.y + p.z * p.z);
      return { x: p.x / len, y: p.y / len, z: p.z / len };
    };

    const normalizedBase = baseVertices.map(normalize);

    // 20 Icosahedron faces (indices of vertices)
    const baseFaces = [
      [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
      [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
      [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
      [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
    ];

    // Subsubdividing to frequency 2
    const vertices: Point3D[] = [...normalizedBase];
    const edgesMap = new Map<string, Edge>();

    // Helper to get or create midpoint on sphere
    const midpointsCache: Record<string, number> = {};
    const getMidpoint = (idx1: number, idx2: number): number => {
      const key = idx1 < idx2 ? `${idx1}_${idx2}` : `${idx2}_${idx1}`;
      if (midpointsCache[key] !== undefined) return midpointsCache[key];

      const p1 = vertices[idx1];
      const p2 = vertices[idx2];
      const mid = normalize({
        x: (p1.x + p2.x) / 2,
        y: (p1.y + p2.y) / 2,
        z: (p1.z + p2.z) / 2,
      });

      vertices.push(mid);
      const newIdx = vertices.length - 1;
      midpointsCache[key] = newIdx;
      return newIdx;
    };

    // Subdivide faces
    baseFaces.forEach(([v1, v2, v3]) => {
      const a = getMidpoint(v1, v2);
      const b = getMidpoint(v2, v3);
      const c = getMidpoint(v3, v1);

      // Create new subdivisions (we only need the unique edges for wireframe!)
      const addEdge = (idxA: number, idxB: number) => {
        const key = idxA < idxB ? `${idxA}_${idxB}` : `${idxB}_${idxA}`;
        if (!edgesMap.has(key)) {
          edgesMap.set(key, { a: idxA, b: idxB });
        }
      };

      // Edges for the 4 subdivided triangles: (v1, a, c), (v2, b, a), (v3, c, b), (a, b, c)
      addEdge(v1, a); addEdge(a, c); addEdge(c, v1);
      addEdge(v2, b); addEdge(b, a); addEdge(a, v2);
      addEdge(v3, c); addEdge(c, b); addEdge(b, v3);
      addEdge(a, b); addEdge(b, c); addEdge(c, a);
    });

    const edges = Array.from(edgesMap.values());

    // Setup angles
    let rotX = 0.5;
    let rotY = 0.5;
    let floatOffset = 0;

    let animationId: number;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;

      // Keep canvas resolution in sync with screen pixel density (Retina/High-DPI support)
      if (canvas.width !== dimensions.width * dpr || canvas.height !== dimensions.height * dpr) {
        canvas.width = dimensions.width * dpr;
        canvas.height = dimensions.height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);

      // Smooth mouse tracking
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Incremental rotation + mouse displacement
      rotX += 0.0015;
      rotY += 0.002;
      floatOffset += 0.01;

      // Parallax scroll effect adds extra rotational motion
      const scrollOffset = scrollYRef.current * 0.0012;
      const currentRotX = rotX + mouse.y * 0.3 + scrollOffset;
      const currentRotY = rotY + mouse.x * 0.3 + scrollOffset * 0.5;

      const scale = Math.min(dimensions.width, dimensions.height) * 0.38;
      const cx = dimensions.width / 2;
      const cy = dimensions.height / 2 + Math.sin(floatOffset) * 8; // Float animation

      // Project vertices to 2D
      const projected = vertices.map((v) => {
        // Rotate Y
        let x1 = v.x * Math.cos(currentRotY) - v.z * Math.sin(currentRotY);
        let z1 = v.x * Math.sin(currentRotY) + v.z * Math.cos(currentRotY);

        // Rotate X
        let y2 = v.y * Math.cos(currentRotX) - z1 * Math.sin(currentRotX);
        let z2 = v.y * Math.sin(currentRotX) + z1 * Math.cos(currentRotX);

        // Perspective Projection
        const fov = 1.8;
        const perspective = fov / (fov + z2 * 0.35);

        let px = cx + x1 * scale * perspective;
        let py = cy + y2 * scale * perspective;

        // Proximity vertex displacement effect (warps around cursor)
        const mouseCanvas = mouseCanvasRef.current;
        if (mouseCanvas.active) {
          const dx = px - mouseCanvas.x;
          const dy = py - mouseCanvas.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 90; // Proximity field radius (pixels)
          if (dist < maxDist && dist > 0) {
            const force = (maxDist - dist) / maxDist; // 0 (far) to 1 (near)
            const push = force * 24; // Push intensity (pixels)
            px += (dx / dist) * push;
            py += (dy / dist) * push;
          }
        }

        return {
          px,
          py,
          pz: z2, // keep depth for visual effects
          perspective
        };
      });

      // Draw Edges (with intensity based on depth)
      edges.forEach(({ a, b }) => {
        const ptA = projected[a];
        const ptB = projected[b];

        // Depth cueing (front lines are brighter than back lines)
        const avgZ = (ptA.pz + ptB.pz) / 2; // Range ~ -1 to 1
        const opacity = Math.max(0.08, 0.7 - (avgZ + 1) * 0.28);

        ctx.beginPath();
        ctx.moveTo(ptA.px, ptA.py);
        ctx.lineTo(ptB.px, ptB.py);

        // Blueprint Blue: rgba(43, 89, 195, opacity)
        ctx.strokeStyle = `rgba(43, 89, 195, ${opacity})`;
        ctx.lineWidth = Math.max(0.5, 1.2 * ((ptA.perspective + ptB.perspective) / 2));
        ctx.stroke();
      });

      // Draw Nodes (Joint points)
      projected.forEach((pt) => {
        const opacity = Math.max(0.1, 0.8 - (pt.pz + 1) * 0.3);
        const radius = Math.max(1, 2.8 * pt.perspective);

        ctx.beginPath();
        ctx.arc(pt.px, pt.py, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(43, 89, 195, ${opacity})`;
        ctx.fill();

        // Draw outer concentric circles on front nodes for high-tech aesthetic
        if (pt.pz < -0.3) {
          ctx.beginPath();
          ctx.arc(pt.px, pt.py, radius * 2.5, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(43, 89, 195, ${opacity * 0.35})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });

      // Subtly draw some inner core glowing particles
      ctx.beginPath();
      projected.slice(0, 12).forEach((pt, idx) => {
        if (idx % 3 === 0) {
          ctx.arc(pt.px, pt.py, 1.2, 0, Math.PI * 2);
        }
      });
      ctx.fillStyle = 'rgba(43, 89, 195, 0.4)';
      ctx.fill();

      ctx.restore();
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [dimensions]);

  return (
    <div ref={containerRef} className="w-full h-full relative" id="hero-3d-wrapper">
      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        className="w-full h-full block pointer-events-none"
        id="hero-3d-canvas"
      />
    </div>
  );
}
