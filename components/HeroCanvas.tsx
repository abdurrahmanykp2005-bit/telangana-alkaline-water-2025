"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  life: number;
  maxLife: number;
  type: "mist" | "sparkle";
}

interface Bird {
  x: number;
  y: number;
  vx: number;
  vy: number;
  wingAngle: number;
  wingDir: number;
  size: number;
  opacity: number;
}

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const birdsRef = useRef<Bird[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Initialize birds
    const initBirds = () => {
      birdsRef.current = Array.from({ length: 6 }, (_, i) => ({
        x: -50 - i * 120,
        y: canvas.height * 0.18 + Math.sin(i * 1.3) * 60,
        vx: 0.4 + Math.random() * 0.3,
        vy: Math.sin(i * 0.8) * 0.1,
        wingAngle: Math.random() * Math.PI,
        wingDir: 1,
        size: 4 + Math.random() * 3,
        opacity: 0.7 + Math.random() * 0.3,
      }));
    };
    initBirds();

    const spawnParticle = (
      x: number,
      y: number,
      type: "mist" | "sparkle"
    ) => {
      if (particlesRef.current.length > 180) return;
      particlesRef.current.push({
        x,
        y,
        vx: (Math.random() - 0.5) * (type === "mist" ? 0.5 : 1.2),
        vy: -(Math.random() * (type === "mist" ? 0.4 : 0.8)),
        radius: type === "mist" ? 20 + Math.random() * 30 : 1 + Math.random() * 2,
        opacity: type === "mist" ? 0.12 : 0.6,
        life: 0,
        maxLife: type === "mist" ? 200 + Math.random() * 100 : 60 + Math.random() * 40,
        type,
      });
    };

    const drawMountains = (t: number) => {
      const W = canvas.width;
      const H = canvas.height;

      // Sky gradient - deep blue to teal
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.65);
      skyGrad.addColorStop(0, "#03080F");
      skyGrad.addColorStop(0.3, "#0A1628");
      skyGrad.addColorStop(0.6, "#0D2A45");
      skyGrad.addColorStop(1, "#0E3D5A");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // Sun/light halo
      const sunX = W * 0.62;
      const sunY = H * 0.18;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, W * 0.45);
      sunGlow.addColorStop(0, "rgba(200, 230, 255, 0.22)");
      sunGlow.addColorStop(0.3, "rgba(0, 180, 255, 0.1)");
      sunGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, W, H);

      // Sun rays
      ctx.save();
      ctx.translate(sunX, sunY);
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2 + t * 0.002;
        const pulse = 1 + Math.sin(t * 0.02 + i) * 0.08;
        const rayLen = W * 0.4 * pulse;
        const rayGrad = ctx.createLinearGradient(
          0, 0,
          Math.cos(angle) * rayLen,
          Math.sin(angle) * rayLen
        );
        rayGrad.addColorStop(0, "rgba(100, 200, 255, 0.12)");
        rayGrad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.strokeStyle = rayGrad;
        ctx.lineWidth = 30 + Math.sin(t * 0.015 + i) * 10;
        ctx.globalAlpha = 0.25 + Math.sin(t * 0.018 + i * 0.5) * 0.08;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(
          Math.cos(angle) * rayLen,
          Math.sin(angle) * rayLen
        );
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // Far mountains (background)
      const drawMountainRange = (
        peaks: number[][],
        colorTop: string,
        colorBot: string,
        snowY?: number
      ) => {
        ctx.beginPath();
        ctx.moveTo(0, H);
        peaks.forEach(([x, y]) => {
          ctx.lineTo(x, y);
        });
        ctx.lineTo(W, H);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, peaks.reduce((m, p) => Math.min(m, p[1]), H), 0, H);
        grad.addColorStop(0, colorTop);
        grad.addColorStop(1, colorBot);
        ctx.fillStyle = grad;
        ctx.fill();

        // Snow caps
        if (snowY !== undefined) {
          peaks.forEach(([px, py]) => {
            if (py < snowY) {
              ctx.save();
              ctx.beginPath();
              const snowGrad = ctx.createRadialGradient(px, py, 0, px, py, (snowY - py) * 0.7);
              snowGrad.addColorStop(0, "rgba(220, 240, 255, 0.9)");
              snowGrad.addColorStop(0.6, "rgba(180, 220, 255, 0.5)");
              snowGrad.addColorStop(1, "rgba(0,0,0,0)");
              ctx.fillStyle = snowGrad;
              ctx.arc(px, py, (snowY - py) * 0.65, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          });
        }
      };

      // Background distant mountains
      drawMountainRange(
        [
          [0, H * 0.55],
          [W * 0.1, H * 0.28],
          [W * 0.22, H * 0.42],
          [W * 0.35, H * 0.18],
          [W * 0.48, H * 0.38],
          [W * 0.58, H * 0.14],
          [W * 0.7, H * 0.32],
          [W * 0.8, H * 0.22],
          [W * 0.9, H * 0.45],
          [W, H * 0.5],
        ],
        "#0D2840",
        "#0A2035",
        H * 0.28
      );

      // Mid mountains
      drawMountainRange(
        [
          [0, H * 0.65],
          [W * 0.08, H * 0.42],
          [W * 0.18, H * 0.55],
          [W * 0.3, H * 0.34],
          [W * 0.42, H * 0.48],
          [W * 0.55, H * 0.38],
          [W * 0.68, H * 0.52],
          [W * 0.78, H * 0.4],
          [W * 0.88, H * 0.56],
          [W, H * 0.62],
        ],
        "#0B2235",
        "#081A28",
        H * 0.42
      );

      // Foreground hills
      drawMountainRange(
        [
          [0, H * 0.78],
          [W * 0.12, H * 0.65],
          [W * 0.25, H * 0.72],
          [W * 0.38, H * 0.62],
          [W * 0.5, H * 0.68],
          [W * 0.62, H * 0.6],
          [W * 0.72, H * 0.7],
          [W * 0.85, H * 0.64],
          [W, H * 0.73],
        ],
        "#0E3A20",
        "#092518"
      );

      // Waterfall
      const wfX = W * 0.62;
      const wfTop = H * 0.22;
      const wfBot = H * 0.6;
      const wfW = 18 + Math.sin(t * 0.05) * 3;
      const wfGrad = ctx.createLinearGradient(wfX, wfTop, wfX, wfBot);
      wfGrad.addColorStop(0, "rgba(180, 230, 255, 0.9)");
      wfGrad.addColorStop(0.4, "rgba(120, 200, 255, 0.7)");
      wfGrad.addColorStop(0.8, "rgba(80, 180, 255, 0.5)");
      wfGrad.addColorStop(1, "rgba(60, 160, 255, 0.2)");
      ctx.fillStyle = wfGrad;
      ctx.fillRect(wfX - wfW / 2, wfTop, wfW, wfBot - wfTop);

      // Waterfall shimmer lines
      for (let i = 0; i < 5; i++) {
        const shimX = wfX - wfW / 2 + (wfW * i) / 5;
        const shimGrad = ctx.createLinearGradient(shimX, wfTop, shimX, wfBot);
        shimGrad.addColorStop(
          ((t * 0.003 + i * 0.2) % 1),
          "rgba(255,255,255,0.4)"
        );
        shimGrad.addColorStop(
          ((t * 0.003 + i * 0.2 + 0.1) % 1),
          "rgba(255,255,255,0)"
        );
        ctx.strokeStyle = shimGrad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(shimX, wfTop);
        ctx.lineTo(shimX, wfBot);
        ctx.stroke();
      }

      // Spray/mist at waterfall base
      if (Math.random() < 0.3) {
        spawnParticle(
          wfX + (Math.random() - 0.5) * 60,
          wfBot - 20,
          "mist"
        );
      }
      if (Math.random() < 0.15) {
        spawnParticle(
          wfX + (Math.random() - 0.5) * 30,
          wfBot - 5,
          "sparkle"
        );
      }

      // River at the bottom
      const riverTop = H * 0.6;
      const riverGrad = ctx.createLinearGradient(0, riverTop, 0, H);
      riverGrad.addColorStop(0, "#0D3D5A");
      riverGrad.addColorStop(0.3, "#0A2E44");
      riverGrad.addColorStop(1, "#062030");
      ctx.fillStyle = riverGrad;
      ctx.fillRect(0, riverTop, W, H - riverTop);

      // River waves
      for (let w = 0; w < 6; w++) {
        const wy = riverTop + 15 + w * 22;
        const waveOffset = (t * (0.8 + w * 0.15)) % (W * 2);
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0, 200, 255, ${0.08 + w * 0.01})`;
        ctx.lineWidth = 1.5;
        for (let x = -W + waveOffset; x < W * 2; x += 4) {
          const y = wy + Math.sin((x / W) * Math.PI * 6 + t * 0.03 + w) * (3 + w * 0.5);
          x === -W + waveOffset ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // River light reflection
      const refGrad = ctx.createLinearGradient(W * 0.45, riverTop, W * 0.75, riverTop + 80);
      refGrad.addColorStop(0, "rgba(150, 220, 255, 0)");
      refGrad.addColorStop(0.5, "rgba(150, 220, 255, 0.15)");
      refGrad.addColorStop(1, "rgba(150, 220, 255, 0)");
      ctx.fillStyle = refGrad;
      ctx.fillRect(W * 0.4, riverTop, W * 0.35, 100);

      // Forest silhouette
      const drawTree = (x: number, h: number, alpha: number) => {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "#062010";
        // Trunk
        ctx.fillRect(x - 2, H * 0.62, 4, h * 0.3);
        // Canopy layers
        for (let l = 0; l < 3; l++) {
          const ly = H * 0.62 - l * h * 0.22;
          const lw = (h * 0.5) * (1 - l * 0.25);
          ctx.beginPath();
          ctx.moveTo(x, ly - h * 0.18);
          ctx.lineTo(x - lw, ly);
          ctx.lineTo(x + lw, ly);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      };

      // Tree row
      const treePositions = [
        [0.05, 60, 0.9], [0.12, 80, 0.85], [0.18, 55, 0.9],
        [0.25, 70, 0.8], [0.32, 90, 0.75], [0.72, 75, 0.8],
        [0.8, 60, 0.85], [0.87, 85, 0.8], [0.93, 65, 0.9],
        [0.97, 50, 0.85],
      ];
      treePositions.forEach(([xr, h, a]) => drawTree(W * xr, h, a));

      // Overall dark vignette overlay
      const vignette = ctx.createRadialGradient(
        W / 2, H / 2, H * 0.1,
        W / 2, H / 2, H * 0.9
      );
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(1, "rgba(0,0,0,0.55)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, W, H);

      // Bottom dark fade for content
      const bottomFade = ctx.createLinearGradient(0, H * 0.7, 0, H);
      bottomFade.addColorStop(0, "rgba(3,8,15,0)");
      bottomFade.addColorStop(1, "rgba(3,8,15,1)");
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, H * 0.7, W, H * 0.3);
    };

    const drawBirds = () => {
      const birds = birdsRef.current;
      const W = canvas.width;
      const H = canvas.height;

      birds.forEach((bird) => {
        bird.x += bird.vx;
        bird.y += bird.vy;
        bird.wingAngle += bird.wingDir * 0.08;
        if (Math.abs(bird.wingAngle) > 0.5) bird.wingDir *= -1;

        if (bird.x > W + 80) {
          bird.x = -50 - Math.random() * 100;
          bird.y = H * 0.12 + Math.random() * H * 0.15;
        }

        // Draw bird as simple silhouette
        ctx.save();
        ctx.globalAlpha = bird.opacity * 0.85;
        ctx.fillStyle = "rgba(10, 30, 60, 0.85)";
        ctx.translate(bird.x, bird.y);
        ctx.scale(bird.size / 5, bird.size / 5);

        // Body
        ctx.beginPath();
        ctx.ellipse(0, 0, 8, 3, 0, 0, Math.PI * 2);
        ctx.fill();

        // Wings
        ctx.save();
        ctx.rotate(bird.wingAngle * 0.5);
        ctx.beginPath();
        ctx.moveTo(-2, 0);
        ctx.quadraticCurveTo(-10, -12 * Math.abs(Math.sin(bird.wingAngle)), -18, 0);
        ctx.quadraticCurveTo(-10, 4, -2, 0);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.rotate(-bird.wingAngle * 0.5);
        ctx.beginPath();
        ctx.moveTo(2, 0);
        ctx.quadraticCurveTo(10, -12 * Math.abs(Math.sin(bird.wingAngle)), 18, 0);
        ctx.quadraticCurveTo(10, 4, 2, 0);
        ctx.fill();
        ctx.restore();

        ctx.restore();
      });
    };

    const drawParticles = () => {
      const toRemove: number[] = [];
      particlesRef.current.forEach((p, i) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        const lifeRatio = p.life / p.maxLife;

        if (p.life >= p.maxLife) {
          toRemove.push(i);
          return;
        }

        ctx.save();
        if (p.type === "mist") {
          const fade = lifeRatio < 0.2
            ? lifeRatio / 0.2
            : lifeRatio > 0.7
            ? (1 - lifeRatio) / 0.3
            : 1;
          ctx.globalAlpha = p.opacity * fade;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, "rgba(150, 220, 255, 0.5)");
          grad.addColorStop(1, "rgba(0, 100, 200, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * (1 + lifeRatio * 0.5), 0, Math.PI * 2);
          ctx.fill();
        } else {
          const fade = 1 - lifeRatio;
          ctx.globalAlpha = p.opacity * fade;
          ctx.fillStyle = "rgba(200, 240, 255, 0.9)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
      // Remove dead particles in reverse
      for (let i = toRemove.length - 1; i >= 0; i--) {
        particlesRef.current.splice(toRemove[i], 1);
      }
    };

    const animate = (timestamp: number) => {
      timeRef.current = timestamp;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawMountains(timestamp);
      drawBirds();
      drawParticles();
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-canvas"
      aria-hidden="true"
    />
  );
}
