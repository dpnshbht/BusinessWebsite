import React, { useRef, useEffect } from 'react';
import { Typography, Button } from "@material-tailwind/react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial } from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";

import { Icosahedron, Edges } from "@react-three/drei";

const AnimatedShape = () => {
  const meshRef = useRef<any>();
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.15;
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <Icosahedron ref={meshRef} args={[1, 1]} scale={1.8}>
      <meshBasicMaterial color="transparent" opacity={0} transparent />
      <Edges scale={1.05} threshold={15} color="#6750A4" />
    </Icosahedron>
  );
};

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    const els = document.querySelectorAll('.stats-counter');
    els.forEach(el => {
      if (el instanceof HTMLElement) {
        const target = parseInt(el.getAttribute('data-target') || '100', 10);
        const obj = { count: 0 };
        gsap.to(obj, {
          count: target,
          duration: 2,
          ease: "power1.out",
          roundProps: "count",
          onUpdate: () => {
            el.innerText = obj.count + "+";
          }
        });
      }
    });
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-gray-900 pt-16 transition-colors duration-300">
      <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 opacity-40 dark:opacity-80">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[2, 2, 2]} intensity={2} color="#ffffff" />
          <AnimatedShape />
        </Canvas>
      </motion.div>
      
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <Typography
            variant="h1"
            color="inherit"
            className="mb-4 text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-blue-gray-900 dark:text-white"
          >
            Transform Your Business <br className="hidden md:inline" /> with Secure IT Solutions
          </Typography>
          <Typography
            variant="lead"
            color="inherit"
            className="mb-8 opacity-80 max-w-2xl mx-auto font-medium text-gray-700 dark:text-gray-300"
          >
            Empowering modern enterprises with cutting-edge IT consulting, robust cybersecurity, and scalable API automation.
          </Typography>
          
          <div className="flex justify-center gap-4 mb-16">
            <Button size="lg" color="indigo" className="rounded-full shadow-lg shadow-indigo-500/30">
              Get Free Consultation
            </Button>
            <Button size="lg" variant="outlined" color="indigo" className="rounded-full bg-white/50 dark:bg-gray-800/50 dark:border-gray-500 dark:text-indigo-200 backdrop-blur-sm">
              Discover Services
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[ { label: "Clients", val: "200" }, { label: "Projects", val: "500" }, { label: "Experts", val: "50" }, { label: "Awards", val: "15" } ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center p-6 bg-white dark:bg-white/10 backdrop-blur-xl rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.25)] transition-all dark:shadow-indigo-500/20 border border-gray-100 dark:border-white/10">
                <Typography variant="h3" color="indigo" className="font-bold stats-counter dark:text-indigo-300 drop-shadow-sm dark:drop-shadow-none" data-target={stat.val}>
                  0+
                </Typography>
                <Typography variant="small" color="inherit" className="font-semibold uppercase tracking-wider text-blue-gray-900 dark:text-gray-100">
                  {stat.label}
                </Typography>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
