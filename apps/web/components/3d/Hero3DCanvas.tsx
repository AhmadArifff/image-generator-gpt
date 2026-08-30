"use client";

import React, { useEffect, useRef } from "react";

export function Hero3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    // Mouse Tracking with smooth interpolation
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = e.clientX - rect.left;
      targetMouseY = e.clientY - rect.top;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // 3D Particles Definition
    const numParticles = 80;
    const particles: {
      x: number;
      y: number;
      z: number;
      originX: number;
      originY: number;
      originZ: number;
      size: number;
      color: string;
      speed: number;
    }[] = [];

    const colors = ["#06B6D4", "#6366F1", "#38BDF8", "#818CF8", "#A855F7"];

    for (let i = 0; i < numParticles; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const radius = 180 + Math.random() * 220;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      particles.push({
        x,
        y,
        z,
        originX: x,
        originY: y,
        originZ: z,
        size: Math.random() * 2.5 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: (Math.random() * 0.004 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
      });
    }

    // 3D Wireframe Cube Nodes (Exploded Geometry)
    const cubeSize = 90;
    const cubeVertices = [
      [-cubeSize, -cubeSize, -cubeSize],
      [cubeSize, -cubeSize, -cubeSize],
      [cubeSize, cubeSize, -cubeSize],
      [-cubeSize, cubeSize, -cubeSize],
      [-cubeSize, -cubeSize, cubeSize],
      [cubeSize, -cubeSize, cubeSize],
      [cubeSize, cubeSize, cubeSize],
      [-cubeSize, cubeSize, cubeSize],
    ];

    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0], // Back Face
      [4, 5], [5, 6], [6, 7], [7, 4], // Front Face
      [0, 4], [1, 5], [2, 6], [3, 7], // Connecting edges
    ];

    let angleX = 0;
    let angleY = 0;

    // Render Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse follow
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const normMouseX = (mouseX - width / 2) / (width / 2);
      const normMouseY = (mouseY - height / 2) / (height / 2);

      angleY += 0.005 + normMouseX * 0.01;
      angleX += 0.003 + normMouseY * 0.01;

      const fov = 400;
      const centerX = width * 0.75; // Positioned towards right side
      const centerY = height * 0.5;

      // 1. Draw 3D Floating Particles
      particles.forEach((p) => {
        // Rotate around Y and X
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);

        // Y-axis rotation
        let x1 = p.originX * cosY - p.originZ * sinY;
        let z1 = p.originZ * cosY + p.originX * sinY;

        // X-axis rotation
        let y1 = p.originY * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.originY * sinX;

        // 3D Perspective Projection
        const scale = fov / (fov + z2 + 300);
        const projX = centerX + x1 * scale;
        const projY = centerY + y1 * scale;

        if (scale > 0) {
          ctx.beginPath();
          ctx.arc(projX, projY, Math.max(0.5, p.size * scale), 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.min(1, Math.max(0.15, (z2 + 250) / 400));
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // 2. Draw 3D Exploded Wireframe Geometry
      const projectedVertices: [number, number, number][] = [];

      cubeVertices.forEach(([vx, vy, vz]) => {
        const cosY = Math.cos(angleY * 1.5);
        const sinY = Math.sin(angleY * 1.5);
        const cosX = Math.cos(angleX * 1.5);
        const sinX = Math.sin(angleX * 1.5);

        let x1 = vx * cosY - vz * sinY;
        let z1 = vz * cosY + vx * sinY;

        let y1 = vy * cosX - z1 * sinX;
        let z2 = z1 * cosX + vy * sinX;

        const scale = fov / (fov + z2 + 300);
        projectedVertices.push([centerX + x1 * scale, centerY + y1 * scale, z2]);
      });

      // Draw Edges
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(6, 182, 212, 0.4)";
      cubeEdges.forEach(([startIdx, endIdx]) => {
        const p1 = projectedVertices[startIdx];
        const p2 = projectedVertices[endIdx];

        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
      });

      // Draw Glowing Vertices
      projectedVertices.forEach(([px, py, pz]) => {
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = "#38BDF8";
        ctx.shadowColor = "#06B6D4";
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-70"
    />
  );
}
