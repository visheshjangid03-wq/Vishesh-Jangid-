/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, Suspense } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, useMotionValue, AnimatePresence } from 'motion/react';
import { Menu, ShoppingBag, ArrowRight, Sparkles, ChevronDown, Globe, Zap, Shield, Target, Box, X } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF, PresentationControls, ContactShadows } from '@react-three/drei';

// --- Components ---

/**
 * Animated Marquee for high-energy motion
 */
const Marquee = ({ text, reverse = false, speed = "slow" }: { text: string, reverse?: boolean, speed?: "slow" | "fast" }) => {
  return (
    <div className="flex overflow-hidden whitespace-nowrap border-y border-brand-cream/10 py-4 select-none">
      <div className={`flex shrink-0 items-center ${speed === "slow" ? "animate-marquee-slow" : "animate-marquee"} ${reverse ? "direction-reverse" : ""}`}>
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-[12vw] font-black uppercase tracking-tighter mx-4 text-stroke hover:text-brand-neon transition-colors duration-500">
            {text} •
          </span>
        ))}
      </div>
    </div>
  );
};

/**
 * character-by-character text reveal on scroll - refined
 */
const TextReveal = ({ text, className = "" }: { text: string, className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-10%" });

  return (
    <p ref={ref} className={`${className} flex flex-wrap`}>
      {text.split("").map((char, i) => (
        <span key={i} className="relative overflow-hidden inline-block">
          <motion.span
            initial={{ y: "100%" }}
            animate={isInView ? { y: 0 } : { y: "100%" }}
            transition={{ 
              duration: 0.4, 
              delay: i * 0.005, 
              ease: [0.33, 1, 0.68, 1] 
            }}
            className="inline-block whitespace-pre"
          >
            {char}
          </motion.span>
        </span>
      ))}
    </p>
  );
};

const FadeScrollWord = ({ word, progress, range }: { word: string, progress: any, range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.1, 1]);
  return (
    <motion.span 
      style={{ opacity }}
      className="inline-block mr-[0.3em]"
    >
      {word}
    </motion.span>
  );
};

/**
 * Scroll-linked character opacity fade
 */
const FadeScrollText = ({ text, className = "" }: { text: string, className?: string }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.8", "start 0.2"]
  });

  const words = text.split(" ");

  return (
    <div ref={container} className={`${className} flex flex-wrap justify-center leading-[0.9]`}>
      {words.map((word, wordIdx) => {
        const start = wordIdx / words.length;
        const end = start + (1 / words.length);
        
        return (
          <FadeScrollWord 
            key={wordIdx} 
            word={word} 
            progress={scrollYProgress} 
            range={[start, end]} 
          />
        );
      })}
    </div>
  );
};

const TechnicalDetails = () => null;

const AboutPage = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="pt-48 px-6 md:px-12 pb-32"
  >
    <div className="max-w-[1800px] mx-auto">
      <div className="grid lg:grid-cols-12 gap-24 items-start mb-64">
        <div className="lg:col-span-8">
          <span className="font-accent text-[10px] tracking-[1em] uppercase opacity-20 block mb-12 italic">Established — 2012</span>
          <h1 className="text-[12vw] font-display font-medium italic tracking-tighter leading-[0.7] mb-24">
            Our<br />Mission
          </h1>
          <p className="text-3xl md:text-5xl font-display italic tracking-tight leading-tight max-w-4xl opacity-80">
            We exist at the intersection of molecular architecture and emotional resonance. Our purpose is to engineer atmospheres that persist beyond the visible.
          </p>
        </div>
        <div className="lg:col-span-4 flex justify-end">
           <div className="w-1 bg-brand-neon h-64 md:h-96 opacity-40 shrink-0" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-64">
        {[
          { title: "Circular Chemistry", desc: "Our laboratory operates on a zero-waste policy, recycling 98% of all solvent used in the extraction process.", label: "Protocol 01" },
          { title: "Ethical Sourcing", desc: "Direct partnerships with local botanical gardens globally, ensuring transparent and fair labor practices.", label: "Protocol 02" },
          { title: "Carbon Negative", desc: "Every bottle produced offsets twice its carbon footprint through our proprietary reforestation initiative.", label: "Protocol 03" }
        ].map((item, i) => (
          <div key={i} className="p-12 border border-white/5 bg-white/5 group hover:bg-brand-neon hover:text-black transition-all duration-500">
             <span className="font-accent text-[10px] tracking-widest opacity-20 mb-12 block group-hover:opacity-100">{item.label}</span>
             <h4 className="text-4xl font-display italic tracking-tighter mb-8">{item.title}</h4>
             <p className="text-[11px] font-accent tracking-widest uppercase opacity-40 leading-loose group-hover:opacity-100">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="border-t border-white/5 pt-32 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <h3 className="text-6xl font-display italic tracking-tighter">The Vision</h3>
        </div>
        <div className="md:col-span-8">
           <div className="space-y-12">
              <p className="font-accent text-lg tracking-widest uppercase opacity-40 leading-relaxed">
                By 2030, L'Essence aims to become the world's first fully circular high-end fragrance house. We are reimagining the very concept of luxury as a symbiotic relationship between high-performance engineering and planetary stewardship.
              </p>
              <div className="aspect-[21/9] overflow-hidden grayscale">
                <img src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-50 hover:scale-105 transition-transform duration-1000" />
              </div>
           </div>
        </div>
      </div>

      <div className="mt-64 border-t border-white/5 pt-32">
        <span className="font-accent text-[10px] tracking-[1em] uppercase opacity-20 block mb-12">Global Presence</span>
        <div className="grid md:grid-cols-2 gap-px bg-white/5 border border-white/5">
           <div className="p-16 bg-brand-black">
              <h4 className="text-4xl font-display italic tracking-tighter mb-4">Paris Lab</h4>
              <p className="font-accent text-[10px] tracking-widest uppercase opacity-40 mb-8">Molecular Synthesis & Engineering</p>
              <div className="aspect-video grayscale overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-50" />
              </div>
           </div>
           <div className="p-16 bg-brand-black">
              <h4 className="text-4xl font-display italic tracking-tighter mb-4">Kyoto Studio</h4>
              <p className="font-accent text-[10px] tracking-widest uppercase opacity-40 mb-8">Botanical Extraction & Aging</p>
              <div className="aspect-video grayscale overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-50" />
              </div>
           </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const Model3D = () => {
  const { scene } = useGLTF('/Meshy_AI_Coco_Mademoiselle_0506121922_texture.glb');
  return <primitive object={scene} />;
};

const ProductView3D = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="h-screen w-full bg-brand-black flex flex-col"
  >
    <div className="flex-1 w-full relative pt-32">
      <div className="absolute top-48 left-12 z-10 pointer-events-none">
        <span className="font-accent text-[10px] tracking-[1em] uppercase opacity-20 block mb-4 italic">Showcase // 301</span>
        <h2 className="text-6xl md:text-[8vw] font-display font-medium italic tracking-tighter leading-[0.8]">
          The<br />Mademoiselle
        </h2>
        <div className="mt-8 flex items-center gap-4 text-[10px] font-accent tracking-widest uppercase opacity-40">
           <div className="w-8 h-px bg-white/20" />
           <span>Interactive 3D Asset</span>
        </div>
      </div>

      <div className="absolute top-48 right-12 z-10 text-right pointer-events-none">
        <p className="text-[10px] font-accent tracking-[0.4em] uppercase opacity-40 leading-loose max-w-[200px]">
          Rotation: Full Axis<br />
          Scaling: Progressive<br />
          Materials: Photoreal
        </p>
      </div>

      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }}>
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.5} adjustCamera={true}>
            <PresentationControls speed={1.5} global zoom={0.7} polar={[-0.1, Math.PI / 4]}>
              <Model3D />
            </PresentationControls>
          </Stage>
          <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
          <OrbitControls enableZoom={false} makeDefault />
        </Suspense>
      </Canvas>

      <div className="absolute bottom-12 left-12 z-10">
         <div className="p-8 border border-white/5 backdrop-blur-md bg-white/5">
            <p className="text-[9px] font-accent tracking-[0.5em] uppercase opacity-40">Drag to manipulate orbital orientation.</p>
         </div>
      </div>
    </div>
  </motion.div>
);

/**
 * High-performance container with scroll parallax
 */
const RevealSection = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.section
      ref={ref}
      style={{ scale, opacity }}
      className={`min-h-screen flex flex-col items-center justify-center py-24 ${className}`}
    >
      {children}
    </motion.section>
  );
};

// --- Types & Data ---

interface PerfumeProduct {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  image: string;
  specs: {
    longevity: string;
    intensity: string;
  }
}

const COLLECTION: PerfumeProduct[] = [
  {
    id: 'midnight-velvet',
    name: 'Midnight Velvet',
    subtitle: 'Black Violet // Patchouli',
    price: '$285',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop',
    specs: { longevity: '18H', intensity: 'High' }
  },
  {
    id: 'ancient-amber',
    name: 'Ancient Amber',
    subtitle: 'Sandalwood // Resin',
    price: '$245',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',
    specs: { longevity: '12H', intensity: 'Medium' }
  },
  {
    id: 'oud-de-nuit',
    name: 'Oud de Nuit',
    subtitle: 'Agarwood // Jasmine',
    price: '$310',
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800&auto=format&fit=crop',
    specs: { longevity: '24H', intensity: 'Extreme' }
  },
  {
    id: 'lunar-myrrh',
    name: 'Lunar Myrrh',
    subtitle: 'Incense // Cold Musk',
    price: '$260',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop',
    specs: { longevity: '14H', intensity: 'High' }
  },
  {
    id: 'neon-garden',
    name: 'Neon Garden',
    subtitle: 'Synthetic Rose // Moss',
    price: '$225',
    image: 'https://images.unsplash.com/photo-1563170351-be8d188aaad6?q=80&w=800&auto=format&fit=crop',
    specs: { longevity: '10H', intensity: 'Medium' }
  },
  {
    id: 'cobalt-iris',
    name: 'Cobalt Iris',
    subtitle: 'Metallic Iris // Suede',
    price: '$295',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d019cb0?q=80&w=800&auto=format&fit=crop',
    specs: { longevity: '16H', intensity: 'High' }
  }
];

interface ProductCardProps {
  product: PerfumeProduct;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      className="group cursor-pointer border-b border-white/5 py-16"
    >
      <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
        <div className="md:col-span-1 hidden md:block">
           <span className="font-accent text-[10px] tracking-widest opacity-20 italic font-bold">0{index + 1}</span>
        </div>
        
        <div className="md:col-span-2 overflow-hidden bg-brand-dark aspect-square lg:aspect-[4/5]">
          <motion.img 
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            src={product.image} 
            className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 transition-all duration-1000" 
          />
        </div>
        
        <div className="md:col-span-7 space-y-2">
          <p className="text-[9px] font-accent tracking-[0.4em] uppercase opacity-20 group-hover:opacity-100 transition-opacity">{product.subtitle}</p>
          <h4 className="text-5xl md:text-7xl font-display font-medium italic tracking-tighter leading-none group-hover:translate-x-6 transition-transform duration-700">
            {product.name}
          </h4>
        </div>
        
        <div className="md:col-span-2 text-left md:text-right">
           <div className="flex flex-col md:items-end gap-1">
              <span className="font-display italic text-3xl">{product.price}</span>
              <span className="text-[10px] font-accent tracking-[0.2em] uppercase opacity-40">Add to Bag</span>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

const OrbitalCard = ({ item, index, angle, parentRotation, radius, onClick }: any) => {
  const x = useTransform(parentRotation, (rot: number) => Math.sin(angle + rot) * radius);
  const z = useTransform(parentRotation, (rot: number) => Math.cos(angle + rot) * radius);
  const scale = useTransform(z, [-radius, radius], [0.6, 1.3]);
  const opacity = useTransform(z, [-radius, radius], [0.2, 1]);
  const blur = useTransform(z, [-radius, radius], [12, 0]);

  return (
    <motion.div
      style={{
        x,
        z,
        scale,
        opacity,
        filter: useTransform(blur, (v) => `blur(${v}px)`),
        zIndex: useTransform(z, (v) => Math.round(v + radius)),
      }}
      onClick={onClick}
      className="absolute w-72 md:w-[450px] aspect-[4/5] bg-brand-dark rounded-sm overflow-hidden border border-white/5 shadow-2xl cursor-pointer group preserve-3d"
    >
      <img src={item.image} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000" alt={item.name} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-12">
        <span className="font-accent text-[10px] tracking-[0.5em] uppercase text-brand-neon mb-4">Edition 0{index + 1}</span>
        <h4 className="text-4xl md:text-5xl font-display font-medium italic tracking-tighter text-white">{item.name}</h4>
      </div>
    </motion.div>
  );
};

const OrbitalCarousel = ({ items }: { items: PerfumeProduct[] }) => {
  const rotationValue = useMotionValue(0);
  const springRotation = useSpring(rotationValue, { stiffness: 40, damping: 25 });
  const [activeIndex, setActiveIndex] = React.useState(0);

  const radius = 550; 
  const itemsCount = items.length;
  const angleStep = (2 * Math.PI) / itemsCount;

  const onDrag = (_: any, info: any) => {
    const current = rotationValue.get();
    rotationValue.set(current + info.delta.x * 0.003);
  };

  const onDragEnd = (_: any, info: any) => {
    const velocity = info.velocity.x * 0.0008;
    const targetRotation = rotationValue.get() + velocity;
    const snapped = Math.round(targetRotation / angleStep) * angleStep;
    rotationValue.set(snapped);
    
    const rawIndex = -Math.round(snapped / angleStep);
    const normalizedIndex = (rawIndex % itemsCount + itemsCount) % itemsCount;
    setActiveIndex(normalizedIndex);
  };

  const goToItem = (index: number) => {
    const target = -index * angleStep;
    rotationValue.set(target);
    setActiveIndex(index);
  };

  return (
    <div className="relative w-full h-[1000px] flex items-center justify-center overflow-hidden perspective-1000 select-none border-y border-white/5">
      <motion.div 
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0}
        onDrag={onDrag}
        onDragEnd={onDragEnd}
        className="relative w-full h-full flex items-center justify-center preserve-3d cursor-grab active:cursor-grabbing"
      >
        {items.map((item, i) => (
          <OrbitalCard 
            key={item.id}
            item={item}
            index={i}
            angle={i * angleStep}
            parentRotation={springRotation}
            radius={radius}
            onClick={() => goToItem(i)}
          />
        ))}
      </motion.div>

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-full max-w-xl px-6 pointer-events-none">
        <motion.div 
          key={activeIndex}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-12 text-center pointer-events-auto"
        >
          <span className="font-accent text-[11px] tracking-[1em] uppercase opacity-30 mb-6 block italic">Selected Essence</span>
          <h3 className="text-6xl md:text-8xl font-display font-medium italic tracking-tighter mb-8 leading-none">{items[activeIndex].name}</h3>
          <p className="text-[11px] font-accent tracking-[0.4em] uppercase opacity-30 leading-loose mb-12 max-w-sm mx-auto">{items[activeIndex].subtitle}</p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-16 py-6 border border-white/20 rounded-full font-black text-[11px] tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all"
          >
            Pre-Order: {items[activeIndex].price}
          </motion.button>
        </motion.div>
      </div>

      <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-12 pointer-events-none md:px-24">
        <motion.button 
          whileHover={{ scale: 1.1, x: -5 }}
          onClick={() => goToItem((activeIndex - 1 + itemsCount) % itemsCount)}
          className="w-20 h-20 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/5 transition-all pointer-events-auto backdrop-blur-sm"
        >
          <ArrowRight className="rotate-180 opacity-40" size={32} />
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.1, x: 5 }}
          onClick={() => goToItem((activeIndex + 1) % itemsCount)}
          className="w-20 h-20 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/5 transition-all pointer-events-auto backdrop-blur-sm"
        >
          <ArrowRight className="opacity-40" size={32} />
        </motion.button>
      </div>
    </div>
  );
};

const MobileMenu = ({ isOpen, onClose, setCurrentPage, currentPage }: any) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[200] bg-brand-black flex flex-col p-8 md:p-16"
        >
          <div className="flex justify-between items-center mb-12">
             <span className="font-display font-black text-3xl tracking-tighter">L'E</span>
             <button onClick={onClose} className="text-white hover:text-brand-neon transition-colors p-2">
                <X size={32} />
             </button>
          </div>
          
          <nav className="flex flex-col gap-8 mt-12">
            {[
              { id: 'home', label: 'Index' },
              { id: 'cinema', label: 'Cinema' },
              { id: 'about', label: 'Journal' },
              { id: 'contact', label: 'Contact' },
              { id: '3d-view', label: 'Showcase' }
            ].map((item) => (
              <button 
                key={item.label}
                onClick={() => {
                  setCurrentPage(item.id as any);
                  onClose();
                }}
                className={`text-[12vw] font-display font-medium italic tracking-tighter leading-none text-left transition-all hover:translate-x-4 ${currentPage === item.id ? 'text-brand-neon' : 'text-white'}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          
          <div className="mt-auto pt-12 border-t border-white/5 grid grid-cols-2 gap-8">
             <div className="space-y-4">
                <span className="font-accent text-[9px] tracking-widest uppercase opacity-20 block">Connect</span>
                <div className="flex flex-col gap-2 font-accent text-[10px] tracking-widest uppercase">
                   <a href="#" className="hover:text-brand-neon transition-colors">Instagram</a>
                   <a href="#" className="hover:text-brand-neon transition-colors">Twitter</a>
                </div>
             </div>
             <div className="space-y-4 text-right">
                <span className="font-accent text-[9px] tracking-widest uppercase opacity-20 block">Protocol</span>
                <p className="font-accent text-[10px] tracking-widest uppercase opacity-40">Ver. 4.0.0A</p>
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Scroll-linked video playback component
 */
const VideoScrollSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const videoOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const videoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateVideo = (progress: number) => {
      if (video.duration) {
        // Linear mapping from scroll to time
        video.currentTime = progress * video.duration;
      }
    };

    const unsubscribe = smoothProgress.on("change", (latest) => {
      // Offset the progress slightly or clamp it
      const clamped = Math.max(0, Math.min(1, latest));
      updateVideo(clamped);
    });

    return () => unsubscribe();
  }, [smoothProgress]);

  return (
    <div ref={containerRef} className="h-[250vh] relative bg-brand-black">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ opacity: videoOpacity, scale: videoScale }}
          className="relative w-full h-full flex items-center justify-center"
        >
          <video 
            ref={videoRef}
            src="/scene1.mp4"
            muted
            playsInline
            loop
            className="w-full h-full object-cover grayscale brightness-75"
            onLoadedMetadata={() => {
              if (videoRef.current) {
                videoRef.current.pause();
              }
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-brand-black opacity-60" />
        </motion.div>

        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6">
          <motion.div
            style={{ 
              opacity: useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]),
              y: useTransform(scrollYProgress, [0.3, 0.5, 0.7], [50, 0, -50])
            }}
            className="text-center"
          >
            <span className="font-accent text-[10px] tracking-[1.5em] uppercase text-brand-neon mb-8 block font-bold">Visualizing Scent</span>
            <h2 className="text-[12vw] font-display font-medium italic tracking-tighter leading-none">Cerebral<br />Dynamics</h2>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

/**
 * Cinema View - Dedicated scroll video experience
 */
const CinemaView = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-brand-black min-h-screen"
    >
      <div className="pt-48 px-6 md:px-12 pb-32">
        <div className="max-w-[1800px] mx-auto text-center mb-32">
          <span className="font-accent text-[10px] tracking-[1.5em] uppercase text-brand-neon mb-8 block font-bold">Atmospheric Engine</span>
          <h1 className="text-[10vw] font-display font-medium italic tracking-tighter leading-none mb-12">Cinematic<br />Symmetry</h1>
          <p className="max-w-xl mx-auto font-accent text-xs tracking-[0.4em] uppercase opacity-40 leading-loose">
            Exploration of fluid dynamics and olfactory persistence. Scroll to manipulate time and texture.
          </p>
        </div>
      </div>
      
      <VideoScrollSection />

      <div className="py-64 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <span className="font-accent text-[10px] tracking-[1em] uppercase opacity-20 block mb-12">Production Notes</span>
          <h3 className="text-4xl md:text-6xl font-display italic tracking-tighter mb-12 opacity-80">The behavior of scent is nonlinear.</h3>
          <p className="font-accent text-sm tracking-[0.3em] uppercase opacity-40 leading-relaxed">
            Our visual laboratory captures the exact moment of molecular diffusion. Each frame represents 1/1000th of a second in the lifecycle of an extract.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// --- App ---

const ContactView = () => {
  const [formData, setFormData] = React.useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setErrorMessage(data.details || data.error || 'Failed to send inquiry');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('A network error occurred. Please try again.');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-48 px-6 md:px-12 pb-32 min-h-screen flex flex-col justify-center"
    >
      <div className="max-w-[1800px] mx-auto w-full grid lg:grid-cols-12 gap-24 items-start">
        <div className="lg:col-span-5">
          <span className="font-accent text-[10px] tracking-[1em] uppercase opacity-20 block mb-12 italic">Direct Inquiry</span>
          <h1 className="text-[12vw] lg:text-[10vw] font-display font-medium italic tracking-tighter leading-[0.7] mb-24">
            Contact<br />Us
          </h1>
          <div className="space-y-12 max-w-sm">
            <div>
              <span className="font-accent text-[9px] tracking-widest uppercase opacity-20 block mb-2">Global Studio</span>
              <p className="font-accent text-sm tracking-widest uppercase leading-relaxed opacity-60">
                12 Avenue des Champs-Élysées, Paris, France
              </p>
            </div>
            <div>
              <span className="font-accent text-[9px] tracking-widest uppercase opacity-20 block mb-2">Digital Correspondence</span>
              <p className="font-accent text-sm tracking-widest uppercase leading-relaxed opacity-60">
                contact@lessence.design
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-12">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <label className="font-accent text-[9px] tracking-widest uppercase opacity-40 block">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-transparent border-b border-white/10 py-4 font-display italic text-2xl focus:border-brand-neon outline-none transition-colors"
                  placeholder="Jean Pierre"
                />
              </div>
              <div className="space-y-4">
                <label className="font-accent text-[9px] tracking-widest uppercase opacity-40 block">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-transparent border-b border-white/10 py-4 font-display italic text-2xl focus:border-brand-neon outline-none transition-colors"
                  placeholder="jp@monarchy.fr"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <label className="font-accent text-[9px] tracking-widest uppercase opacity-40 block">Subject</label>
              <input 
                type="text" 
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full bg-transparent border-b border-white/10 py-4 font-display italic text-2xl focus:border-brand-neon outline-none transition-colors"
                placeholder="Molecular Inquiry"
              />
            </div>

            <div className="space-y-4">
              <label className="font-accent text-[9px] tracking-widest uppercase opacity-40 block">Your Message</label>
              <textarea 
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-transparent border-b border-white/10 py-4 font-display italic text-2xl focus:border-brand-neon outline-none transition-colors resize-none"
                placeholder="Tell us about your requirements..."
              />
            </div>

            <div className="flex items-center justify-between pt-12">
              <button 
                type="submit"
                disabled={status === 'sending'}
                className="px-16 py-6 border border-white/20 rounded-full font-black text-[12px] tracking-[0.3em] uppercase hover:bg-white hover:text-black transition-all flex items-center gap-4 group disabled:opacity-50"
              >
                {status === 'sending' ? 'Transmitting...' : 'Send Inquiry'}
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </button>

              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <motion.p 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="font-accent text-[10px] tracking-widest uppercase text-brand-neon italic"
                  >
                    Transmission Complete.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="font-accent text-[9px] tracking-widest uppercase text-red-500 italic text-right max-w-[300px]"
                  >
                    {errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = React.useState<'home' | 'about' | '3d-view' | 'contact' | 'cinema'>('home');
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Parallax and fade transforms for Home page
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const featuredProductY = useTransform(scrollYProgress, [0.6, 0.9], [0, -100]);

  return (
    <div className="bg-brand-black selection:bg-brand-neon selection:text-brand-black">
      <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-8 md:px-16 md:py-12 mix-blend-difference">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          <span 
            onClick={() => setCurrentPage('home')}
            className="font-display font-black text-3xl tracking-tighter hover:text-brand-neon transition-colors cursor-pointer"
          >
            L'E
          </span>
          <div className="flex items-center gap-12 font-accent text-[10px] tracking-[0.5em] uppercase font-bold">
            <div className="hidden lg:flex items-center gap-12 opacity-40">
              <button onClick={() => setCurrentPage('home')} className={`hover:opacity-100 transition-opacity ${currentPage === 'home' ? 'opacity-100 text-brand-neon' : ''}`}>Index</button>
              <button 
                onClick={() => setCurrentPage('cinema')} 
                className={`hover:opacity-100 transition-opacity ${currentPage === 'cinema' ? 'opacity-100 text-brand-neon' : ''}`}
              >
                Cinema
              </button>
              <button onClick={() => setCurrentPage('about')} className={`hover:opacity-100 transition-opacity ${currentPage === 'about' ? 'opacity-100 text-brand-neon' : ''}`}>Journal</button>
              <button onClick={() => setCurrentPage('about')} className={`hover:opacity-100 transition-opacity ${currentPage === 'about' ? 'opacity-100 text-brand-neon' : ''}`}>Info</button>
              <button onClick={() => setCurrentPage('contact')} className={`hover:opacity-100 transition-opacity ${currentPage === 'contact' ? 'opacity-100 text-brand-neon' : ''}`}>Contact</button>
              <button onClick={() => setCurrentPage('3d-view')} className={`hover:opacity-100 transition-opacity flex items-center gap-2 ${currentPage === '3d-view' ? 'opacity-100 text-brand-neon' : ''}`}>
                <Box size={10} />
                Showcase
              </button>
            </div>
            <button className="text-white hover:text-brand-neon transition-all">
              <ShoppingBag size={18} />
            </button>
            <button className="lg:hidden text-white hover:text-brand-neon transition-colors" onClick={() => setIsMenuOpen(true)}>
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
      />

      <TechnicalDetails />
      
      {/* Scroll Progress Bar */}
      <motion.div 
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-brand-neon z-[110] origin-left"
      />

      {currentPage === 'home' ? (
        <>
          {/* Hero Section */}
          <section className="relative min-h-[120vh] flex flex-col items-center justify-center px-6 pt-32 overflow-hidden border-b border-white/5">
            <div className="absolute inset-0 z-0 opacity-40">
              <motion.div 
                style={{ 
                  scale: heroScale,
                  opacity: heroOpacity
                }}
                className="w-full h-full flex items-center justify-center"
              >
                 <img src="https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover grayscale brightness-50" />
              </motion.div>
            </div>

            <div className="relative z-10 w-full max-w-[1800px] mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <span className="font-accent text-[12px] tracking-[0.8em] uppercase font-bold opacity-30 block mb-12 italic">Collection 26 // Prototype Edition</span>
                <h1 className="font-display font-medium text-[18vw] lg:text-[15vw] leading-[0.7] tracking-tighter">
                  Pure<br />
                  <span className="italic">Essence</span>
                </h1>
              </motion.div>

              <div className="grid lg:grid-cols-3 gap-12 mt-32 border-t border-white/5 pt-12">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1.5, delay: 0.8 }}
                  className="hidden lg:block"
                >
                   <span className="font-accent text-[10px] tracking-[0.5em] uppercase opacity-20">Protocol: Diffusion_X</span>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.5, delay: 1 }}
                  className="text-center"
                >
                  <p className="font-accent text-[10px] md:text-xs tracking-[0.4em] uppercase leading-relaxed opacity-40 max-w-sm mx-auto">
                    Engineering the molecular geometry of rare high-end olfactory poetry.
                  </p>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1.5, delay: 1.2 }}
                  className="flex justify-end items-end"
                >
                   <div className="w-20 h-px bg-white/20" />
                </motion.div>
              </div>
            </div>
          </section>

          {/* Press Mentions */}
          <section className="py-24 border-y border-brand-white/5 opacity-40 hover:opacity-100 transition-opacity">
            <div className="max-w-[1800px] mx-auto px-6 overflow-hidden relative">
              <div className="flex animate-marquee-slow whitespace-nowrap">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex gap-24 items-center px-12">
                     {['VOGUE', 'HYPEBEAST', 'MONOCLE', 'DAZED', 'COMPLEX'].map(brand => (
                       <span key={brand} className="font-display italic text-2xl md:text-3xl tracking-tighter cursor-default">{brand}</span>
                     ))}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Feature Section */}
          <section className="py-64 border-t border-white/5">
            <div className="max-w-[1800px] mx-auto grid lg:grid-cols-12">
              <div className="lg:col-span-12 px-6 md:px-12 mb-32">
                <span className="font-accent text-[10px] tracking-[1em] uppercase opacity-20 block mb-12">Metrics // Performance</span>
                <h2 className="text-[10vw] font-display font-medium italic tracking-tighter leading-[0.7]">Design Architecture</h2>
              </div>
              
              <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-4 border-t border-white/5">
                {[
                  { id: "01", title: "Kinetic", desc: "Adaptive systems that shift with environment." },
                  { id: "02", title: "Molecular", desc: "Atomic precision in every drop of extract." },
                  { id: "03", title: "Stable", desc: "18h+ Longevity through advanced synthesis." },
                  { id: "04", title: "Global", desc: "Sourcing from remote botanical reserves." }
                ].map((f, i) => (
                  <div key={i} className="p-12 border-r border-b border-light/5 hover:bg-white/5 transition-colors group">
                    <span className="font-accent text-[10px] opacity-20 group-hover:text-brand-neon transition-colors font-bold mb-12 block">{f.id}</span>
                    <h4 className="text-4xl font-display italic tracking-tighter mb-8">{f.title}</h4>
                    <p className="text-[11px] font-accent tracking-widest uppercase opacity-40 leading-loose">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Bento Feature Grid */}
          <section className="py-64 border-t border-white/5">
            <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 min-h-[100vh]">
              <div className="md:col-span-8 p-12 md:p-24 border-r border-white/5 flex flex-col justify-end">
                 <span className="font-accent text-[10px] tracking-[0.5em] uppercase opacity-40 mb-12 block italic">Philosophy // 01</span>
                 <h3 className="text-[12vw] font-display font-medium italic tracking-tighter leading-[0.7] mb-12">Engineering<br />Poetry</h3>
                 <p className="max-w-md text-brand-cream/40 font-accent text-sm tracking-widest leading-relaxed uppercase">
                   Engineered to evolve with skin temperature. A dynamic fragrance architecture that shifts across 12 hours of projection.
                 </p>
              </div>
              
              <div className="md:col-span-4 flex flex-col">
                <div className="p-12 border-b border-white/5 flex-1 flex flex-col justify-between">
                   <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center">
                     <Globe size={16} className="text-brand-cream/40" />
                   </div>
                   <div>
                     <h4 className="text-3xl font-display italic tracking-tighter mb-4">Sourcing</h4>
                     <p className="text-[10px] font-accent tracking-widest uppercase opacity-40 leading-loose">Global network of rare botanical extractors specializing in cold extraction.</p>
                   </div>
                </div>
                
                <div className="p-12 flex-1 flex flex-col justify-between bg-white/5">
                   <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center">
                     <Shield size={16} className="text-brand-cream/40" />
                   </div>
                   <div>
                     <h4 className="text-3xl font-display italic tracking-tighter mb-4">Purity</h4>
                     <p className="text-[10px] font-accent tracking-widest uppercase opacity-40 leading-loose">Certified synthetic-organic hybrids with zero carbon footprint.</p>
                   </div>
                </div>
              </div>
            </div>
          </section>

          {/* Catalogue / Archive Section with Orbital Carousel */}
          <section className="py-64 md:px-12 px-6" id="collection">
            <div className="max-w-[1800px] mx-auto overflow-hidden">
              <div className="flex flex-col md:flex-row justify-between items-end gap-16 mb-40 border-b border-white/5 pb-24">
                <div className="max-w-2xl">
                  <span className="font-accent text-[10px] tracking-[0.5em] uppercase opacity-40 block mb-12 italic">Registry // Ver. 4.0</span>
                  <h2 className="text-7xl md:text-[12vw] font-display font-medium italic tracking-tighter leading-[0.7]">The Archive</h2>
                </div>
                <div className="flex gap-4">
                  <span className="font-accent text-[10px] tracking-widest uppercase opacity-20">Drag or use arrows to explore.</span>
                </div>
              </div>
              
              <OrbitalCarousel items={COLLECTION} />
              
              <div className="mt-24 flex justify-between items-center text-[10px] font-accent tracking-[0.5em] uppercase opacity-20">
                 <span>Limited availability</span>
                 <span>Update every 24h</span>
              </div>
            </div>
          </section>

          {/* Featured Product */}
          <section className="py-64 px-6 overflow-hidden">
            <div className="max-w-[1800px] mx-auto grid lg:grid-cols-12 gap-24 items-center">
              <div className="lg:col-span-7 relative">
                <div className="aspect-[16/9] overflow-hidden bg-brand-dark">
                   <motion.img 
                    style={{ y: featuredProductY }}
                    src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1200&auto=format&fit=crop" 
                    className="w-full h-[120%] object-cover grayscale" 
                   />
                </div>
                <div className="absolute -bottom-24 -left-12 hidden md:block">
                   <h2 className="text-[15vw] font-display font-medium italic tracking-tighter leading-none text-stroke pointer-events-none">Featured</h2>
                </div>
              </div>
              
              <div className="lg:col-span-5 text-left pt-24 lg:pt-0">
                <span className="font-accent text-[10px] tracking-[0.5em] uppercase opacity-40 block mb-12">Featured Edition // 01</span>
                <h2 className="text-6xl md:text-8xl font-display font-medium italic tracking-tighter leading-[0.8] mb-12">Midnight<br />Velvet</h2>
                <p className="text-brand-cream/40 font-accent text-sm tracking-widest uppercase leading-relaxed mb-12 max-w-sm">
                  The first release from our institute. A nocturnal symphony of black violet and patchouli designed for extreme projection and longevity.
                </p>
                <button className="px-12 py-5 border border-white/20 rounded-full font-black tracking-widest uppercase text-[10px] hover:bg-white hover:text-black transition-all">
                  Pre-Order Now
                </button>
              </div>
            </div>
          </section>

          {/* Collaboration */}
          <section className="py-64 px-6">
            <div className="max-w-[1400px] mx-auto text-center">
              <span className="font-accent text-[10px] tracking-[0.5em] uppercase opacity-40 block mb-12 italic">Collaboration Series</span>
              <h2 className="text-[15vw] font-display font-medium italic tracking-tighter leading-[0.7] mb-24">
                Kyoto<br />Radical
              </h2>
              <div className="grid md:grid-cols-2 gap-px bg-white/5 border border-white/5">
                 <div className="p-24 bg-brand-black flex flex-col items-center justify-center">
                    <p className="font-accent text-sm tracking-widest uppercase leading-loose opacity-40">
                      Exploration of Japanese minimalism through Western molecular radicalism. The ultimate equilibrium.
                    </p>
                 </div>
                 <div className="bg-brand-black relative aspect-square overflow-hidden group">
                    <img src="https://images.unsplash.com/photo-1563170351-be8d188aaad6?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover grayscale brightness-50 group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <button className="px-12 py-5 bg-white text-black font-black tracking-widest uppercase text-[10px] rounded-full hover:bg-brand-neon transition-colors">
                          Discover
                       </button>
                    </div>
                 </div>
              </div>
            </div>
          </section>

          {/* Advanced Fade Scroll Section */}
          <section className="py-64 px-6 max-w-5xl mx-auto flex flex-col items-center justify-center">
            <div className="mb-8 overflow-hidden">
              <motion.span 
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                className="font-accent text-[9px] tracking-[0.6em] uppercase text-brand-neon block italic"
              >
                Digital Epistemology // 05
              </motion.span>
            </div>
            <FadeScrollText 
              text="WE ARE ARCHITECTS OF THE INVISIBLE. WE ENGINEER MOMENTS THAT ESCAPE THE VELOCITY OF TIME. OUR METHOD IS RADICAL. OUR RESULT IS ABSOLUTE."
              className="font-sans font-black text-5xl md:text-8xl tracking-tighter uppercase italic text-center text-brand-cream"
            />
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="h-[1px] bg-brand-neon/30 mt-24"
            />
          </section>

          {/* Journal / Editorial Section */}
          <section className="py-64 border-y border-white/5 bg-brand-dark">
            <div className="max-w-[1800px] mx-auto px-6 md:px-12">
               <div className="flex justify-between items-end mb-32">
                  <h2 className="text-6xl md:text-8xl font-display font-medium italic tracking-tighter">The Journal</h2>
                  <button className="font-accent text-[10px] tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity">View All Posts</button>
               </div>
               
               <div className="grid md:grid-cols-3 gap-px bg-white/5 border border-white/5">
                  {[
                    { title: "The Kyoto Lab Sessions", date: "FEB 24", img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600&auto=format&fit=crop" },
                    { title: "Synthetics vs Organics", date: "MAR 12", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600&auto=format&fit=crop" },
                    { title: "The Future of Olfactory", date: "APR 05", img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=600&auto=format&fit=crop" }
                  ].map((post, i) => (
                    <div key={i} className="bg-brand-black p-12 group cursor-pointer overflow-hidden">
                       <div className="aspect-[16/9] mb-8 overflow-hidden">
                          <img src={post.img} className="w-full h-full object-cover grayscale group-hover:scale-110 transition-transform duration-1000" />
                       </div>
                       <div className="flex justify-between items-start mb-4">
                          <span className="font-accent text-[9px] tracking-widest opacity-20">{post.date}</span>
                          <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0" />
                       </div>
                       <h4 className="text-2xl font-display italic tracking-tighter leading-tight">{post.title}</h4>
                    </div>
                  ))}
               </div>
            </div>
          </section>
        </>
      ) : currentPage === 'about' ? (
        <AboutPage />
      ) : currentPage === 'contact' ? (
        <ContactView />
      ) : currentPage === 'cinema' ? (
        <CinemaView />
      ) : (
        <ProductView3D />
      )}

      {/* Footer Marquee */}
      <div className="py-24 border-t border-white/5 opacity-20 hover:opacity-100 transition-opacity">
        <Marquee text="ESSENCE ARCHIVE // SERIES 01 // NOCTURNAL EDITION" speed="slow" />
      </div>

      <footer className="py-64 px-6 bg-brand-black border-t border-white/5">
        <div className="max-w-[1800px] mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-24 items-start mb-48">
            <div className="lg:col-span-2">
              <h4 className="text-6xl font-display font-medium italic tracking-tighter mb-12">L'ESSENCE</h4>
              <p className="font-accent text-[10px] tracking-[0.4em] uppercase opacity-40 leading-loose max-w-sm">
                Redefining the molecular geometry of luxury. Performance meets poetry in every diffusion.
              </p>
            </div>
            
            <div className="space-y-8">
              <span className="font-accent text-[10px] tracking-[0.5em] uppercase opacity-40 block mb-8 italic">Navigation</span>
              <div className="flex flex-col gap-6 font-accent text-[10px] tracking-[0.3em] uppercase font-bold">
                <button onClick={() => setCurrentPage('home')} className="hover:text-brand-neon transition-colors text-left">Index</button>
                <button 
                  onClick={() => {
                    if (currentPage !== 'home') setCurrentPage('home');
                    setTimeout(() => {
                      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }} 
                  className="hover:text-brand-neon transition-colors text-left"
                >
                  Archive
                </button>
                <button onClick={() => setCurrentPage('about')} className="hover:text-brand-neon transition-colors text-left">Journal</button>
                <button onClick={() => setCurrentPage('contact')} className="hover:text-brand-neon transition-colors text-left">Contact</button>
                <button onClick={() => setCurrentPage('3d-view')} className="hover:text-brand-neon transition-colors text-left flex items-center gap-4">
                  <Box size={14} />
                  3D Showcase
                </button>
              </div>
            </div>
            
            <div className="space-y-8">
              <span className="font-accent text-[10px] tracking-[0.5em] uppercase opacity-40 block mb-8 italic">Social</span>
              <div className="flex flex-col gap-6 font-accent text-[10px] tracking-[0.3em] uppercase font-bold text-right md:text-left">
                <a href="#" className="hover:text-brand-neon transition-colors">Instagram</a>
                <a href="#" className="hover:text-brand-neon transition-colors">Twitter</a>
                <a href="#" className="hover:text-brand-neon transition-colors">LinkedIn</a>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 border-t border-white/5 pt-12">
            <span className="font-accent text-[10px] tracking-[0.4em] uppercase opacity-30">© {new Date().getFullYear()} L'ESSENCE INSTITUTE</span>
            <div className="flex gap-12 font-accent text-[10px] tracking-[0.4em] uppercase opacity-30 italic">
               <span>Studio — Kyoto</span>
               <span>Lab — Paris</span>
               <span>Archive — V.2</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
