"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, ShieldCheck, Zap, Activity, Car, IndianRupee, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import ShowroomCarousel from "@/components/ShowroomCarousel";

export default function HomeClient({ arrivingSoonCars }: { arrivingSoonCars: any[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Brands for marquee
  const brands = [
    { name: "Mercedes-Benz", logo: "/logos/mercedes.svg" },
    { name: "BMW", logo: "/logos/bmw.svg" },
    { name: "Audi", logo: "/logos/audi.svg" },
    { name: "Porsche", logo: "/logos/porsche.svg" },
    { name: "Toyota", logo: "/logos/toyota.svg" },
    { name: "Ford", logo: "/logos/ford.svg" },
    { name: "Suzuki", logo: "/logos/suzuki.svg" },
    { name: "Nissan", logo: "/logos/nissan.svg" },
    { name: "Honda", logo: "/logos/honda.svg" },
    { name: "Volkswagen", logo: "/logos/volkswagen.svg" },
    { name: "Jaguar", logo: "/logos/jaguar.svg" },
    { name: "Land Rover", logo: "/logos/landrover.svg" }
  ];
  const duplicatedBrands = [...brands, ...brands];

  return (
    <div ref={containerRef} className="flex flex-col w-full bg-[#FAF8F4] dark:bg-[#111111] text-[#111111] dark:text-white overflow-x-hidden selection:bg-[#C8A45D] selection:text-white transition-colors duration-500">
      
      {/* 1. CINEMATIC HERO (Matching Mockup 100%) */}
      <section className="relative w-full lg:min-h-[100dvh] pt-24 sm:pt-26 lg:pt-28 pb-10 lg:pb-8 px-4 sm:px-6 lg:px-12 flex flex-col justify-between items-center overflow-hidden">
        <div className="max-w-[1600px] w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center relative z-10 flex-grow">
          
          {/* Hero Left (Typography) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col space-y-4 sm:space-y-5 md:space-y-6 z-20"
          >
            <div className="inline-flex items-center gap-2.5 sm:gap-3">
              <span className="w-5 sm:w-6 h-[1.5px] bg-[#111111] dark:bg-white" />
              <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.2em] sm:tracking-[0.25em] uppercase font-semibold text-[#111111]/70 dark:text-white/70">
                PREMIUM PRE-OWNED AUTOMOBILES
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[4.2rem] xl:text-[4.8rem] leading-[0.96] font-heading font-extrabold tracking-tight uppercase text-[#111111] dark:text-white">
              DRIVEN <br />
              BY PASSION <br />
              <span className="text-[#111111]/30 dark:text-white/30 font-light">BACKED BY</span> <br />
              <span className="text-[#111111]/30 dark:text-white/30 font-light">TRUST</span>
            </h1>
            
            <p className="text-xs sm:text-sm md:text-base text-[#111111]/70 dark:text-white/70 max-w-lg font-light leading-relaxed">
              India's premier destination for luxury pre-owned cars, handpicked for those who expect more from every drive.
            </p>
            
            <div className="grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-4 pt-2">
              <Link href="/inventory" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto rounded-full bg-[#111111] dark:bg-white text-white dark:text-[#111111] hover:bg-[#333333] dark:hover:bg-gray-200 px-3 sm:px-8 py-3.5 sm:py-4 text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.18em] font-semibold transition-all duration-300 group flex flex-row items-center justify-center gap-1.5 sm:gap-2.5 shadow-xl whitespace-nowrap min-h-[44px] sm:min-h-[48px]">
                  <span>EXPLORE INVENTORY</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform shrink-0 hidden xs:inline-block sm:inline-block" size={14} />
                </Button>
              </Link>
              <Link href="/sell" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto rounded-full border border-[#111111]/30 dark:border-white/30 bg-[#FAF8F4]/60 dark:bg-[#111111]/60 backdrop-blur-sm text-[#111111] dark:text-white hover:bg-[#111111] hover:text-white dark:hover:bg-white dark:hover:text-[#111111] px-3 sm:px-8 py-3.5 sm:py-4 text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.18em] font-semibold transition-all duration-300 whitespace-nowrap min-h-[44px] sm:min-h-[48px] flex items-center justify-center">
                  SELL YOUR CAR
                </Button>
              </Link>
            </div>

            {/* Bottom Stat Badges with Icons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-5 sm:pt-6 border-t border-[#111111]/10 dark:border-white/10"
            >
              {[
                { icon: Car, val: "200+", label: "Premium Cars" },
                { icon: ShieldCheck, val: "165+", label: "Quality Checks" },
                { icon: IndianRupee, val: "100%", label: "Transparent" },
                { icon: Users, val: "5000+", label: "Happy Clients" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-2.5 sm:gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#111111]/20 dark:border-white/20 flex items-center justify-center shrink-0 text-[#111111] dark:text-white">
                    <stat.icon size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs sm:text-sm font-bold text-[#111111] dark:text-white font-heading">{stat.val}</span>
                    <span className="text-[9px] sm:text-[10px] text-[#111111]/60 dark:text-white/60 font-body leading-tight">{stat.label}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Right (Architectural Car Seamless Blended) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="absolute inset-0 z-0 lg:static lg:relative lg:col-span-7 h-full lg:h-[480px] xl:h-[640px] w-full flex items-center justify-center lg:-mr-12"
          >
            <div className="relative w-full h-full overflow-hidden group">
              <Image 
                src="/hero-bg.png" 
                alt="Luxury White BMW M5 in Architectural Arch" 
                fill 
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center lg:scale-105 lg:group-hover:scale-100 transition-transform duration-1000 ease-out"
                priority
              />
              
              {/* Mobile overlay for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F4]/90 via-[#FAF8F4]/70 to-[#FAF8F4]/90 dark:from-[#111111]/90 dark:via-[#111111]/75 dark:to-[#111111]/95 lg:hidden z-10" />

              {/* Soft Seamless Gradient Blends */}
              <div className="absolute inset-y-0 left-0 w-32 md:w-56 bg-gradient-to-r from-[#FAF8F4] dark:from-[#111111] via-[#FAF8F4]/50 dark:via-[#111111]/50 to-transparent pointer-events-none z-10 hidden lg:block" />
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FAF8F4] dark:from-[#111111] to-transparent pointer-events-none z-10 hidden lg:block" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAF8F4] dark:from-[#111111] to-transparent pointer-events-none z-10 hidden lg:block" />

              {/* Overlay Text Top-Right */}
              <div className="absolute top-10 right-12 text-right text-[#111111] dark:text-white pointer-events-none drop-shadow-md z-20 hidden lg:block">
                <span className="text-[10px] font-mono tracking-[0.25em] uppercase block leading-relaxed opacity-80 font-bold">
                  MORE THAN<br />A CAR.<br />A STANDARD.
                </span>
                <span className="w-8 h-[1px] bg-[#111111] dark:bg-white inline-block mt-2" />
              </div>
            </div>
          </motion.div>
          
        </div>
      </section>

      {/* 2. BRAND MARQUEE BAR (Matching Dark Footer Bar in Mockup) */}
      <section className="py-5 sm:py-6 px-4 sm:px-6 md:px-12 bg-[#0A0A0A] text-white overflow-hidden relative flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 border-t border-white/10">
        <div className="text-[10px] sm:text-xs font-mono tracking-[0.2em] uppercase text-white/60 shrink-0 flex items-center gap-3">
          <span>TRUSTED BY ENTHUSIASTS</span>
          <span className="w-12 h-[1px] bg-white/30 hidden sm:inline-block" />
        </div>
        
        <div className="flex-1 overflow-hidden w-full">
          <motion.div 
            className="flex items-center gap-8 sm:gap-12 py-2 w-max gpu-accelerated"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          >
            {duplicatedBrands.map((brand, idx) => (
              <div key={idx} className="flex items-center justify-center shrink-0 w-20 sm:w-24">
                <img 
                  src={brand.logo} 
                  alt={brand.name} 
                  width={96}
                  height={32}
                  loading="lazy"
                  className="max-h-7 sm:max-h-8 max-w-full object-contain opacity-50 hover:opacity-100 invert brightness-0 transition-opacity duration-300"
                />
              </div>
            ))}
          </motion.div>
        </div>

      </section>

      {/* 3. FEATURED COLLECTIONS (Swiping Carousel) */}
      <ShowroomCarousel cars={arrivingSoonCars} />

      {/* 4. WHY AUTOHEADS (Timeline) */}
      <section className="pt-16 pb-24 sm:pb-32 bg-white dark:bg-[#111111] relative overflow-hidden transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-medium tracking-tight mb-4 sm:mb-6 text-[#111111] dark:text-white transition-colors">
              The AutoHeads <span className="italic text-[#111111]/60 dark:text-white/60">Standard</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#111111]/60 dark:text-white/60 max-w-2xl mx-auto font-light transition-colors px-2">
              We bring radical transparency, unparalleled structural integrity, and concierge-level service to the premium pre-owned automotive market.
            </p>
          </div>

          <div className="space-y-8 sm:space-y-12 relative">
            {/* Center Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#111111]/10 dark:bg-white/10 hidden md:block" />

            {[
              { title: "200+ Point Inspection", desc: "Absolute mechanical perfection guaranteed by certified experts.", icon: ShieldCheck, align: "left" },
              { title: "Transparent Pricing", desc: "No hidden fees. Just honest, market-driven valuation.", icon: Zap, align: "right" },
              { title: "Finance Assistance", desc: "Seamless loan approvals with competitive interest rates tailored to you.", icon: Activity, align: "left" },
              { title: "Documentation Support", desc: "100% transparent paperwork and seamless RTO transfer.", icon: CheckCircle, align: "right" },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                className={`flex flex-col md:flex-row items-center gap-4 sm:gap-6 md:gap-0 ${feature.align === "right" ? "md:flex-row-reverse" : ""}`}
              >
                <div className={`w-full md:flex-1 flex justify-center ${feature.align === "right" ? "md:justify-start" : "md:justify-end"} text-center ${feature.align === "right" ? "md:text-left" : "md:text-right"}`}>
                  <div className="w-full max-w-sm px-6 bg-[#FAF8F4] dark:bg-[#1B1B1B] p-6 sm:p-8 rounded-3xl border border-[#111111]/5 dark:border-white/5 shadow-sm transition-colors duration-500">
                    <h3 className="text-xl sm:text-2xl font-heading font-medium mb-2 sm:mb-3 text-[#111111] dark:text-white transition-colors">{feature.title}</h3>
                    <p className="text-[#111111]/60 dark:text-white/60 text-xs sm:text-sm leading-relaxed transition-colors">{feature.desc}</p>
                  </div>
                </div>
                
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white dark:bg-[#111111] border-4 border-[#FAF8F4] dark:border-[#1B1B1B] shadow-md flex items-center justify-center z-10 shrink-0 text-[#C8A45D] transition-colors duration-500">
                  <feature.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
