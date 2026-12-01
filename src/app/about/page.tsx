"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { 
  ShieldCheck, 
  Award, 
  Users, 
  Handshake, 
  Car, 
  Star, 
  CheckCircle2, 
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8F4] dark:bg-[#0B0B0C] text-[#111111] dark:text-white min-h-screen selection:bg-[#C8A45D] selection:text-white transition-colors duration-500 font-sans overflow-x-hidden">
      
      {/* 1. HERO SECTION (Matching Reference Mockup 100%) */}
      <section className="relative w-full min-h-[80vh] sm:min-h-[85vh] pt-20 sm:pt-24 md:pt-26 lg:pt-28 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-12 flex flex-col justify-between items-center overflow-hidden">
        <div className="max-w-[1600px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10 flex-grow">
          
          {/* Hero Left (Typography & Copy) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col space-y-4 sm:space-y-6 md:space-y-8 z-20"
          >
            <div className="inline-flex items-center gap-2.5 sm:gap-3">
              <span className="w-2 h-2 rounded-full bg-[#C8A45D] shadow-[0_0_10px_#C8A45D]" />
              <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.2em] sm:tracking-[0.25em] uppercase font-semibold text-[#111111]/60 dark:text-white/60">
                AUTOHEADS AUTOMOTIVE EXPERTS
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.96] font-heading font-extrabold tracking-tight text-[#111111] dark:text-white">
              ABOUT <br className="hidden sm:inline" />
              <span className="font-serif italic font-normal text-[#C8A45D] sm:ml-4 block sm:inline tracking-normal">
                US
              </span>
            </h1>

            <p className="text-sm sm:text-base font-serif italic text-[#C8A45D]">
              Driven by Trust and Passion
            </p>
            
            <div className="w-12 sm:w-16 h-[2px] bg-[#C8A45D]" />

            <div className="space-y-3 text-xs sm:text-sm md:text-[15px] text-[#111111]/75 dark:text-white/75 max-w-xl font-light leading-relaxed">
              <p>
                Founded in 2020 by two automotive enthusiasts from Kerala, Autoheads Automotive Experts was born from a shared passion for automobiles and a vision to redefine the pre owned car buying experience.
              </p>
              <p>
                What started as a passion driven initiative has grown into a dedicated team that shares one core belief: A great car deserves a great history, and every customer deserves complete confidence in their purchase.
              </p>
              <p>
                At Autoheads, we measure our success not by the volume of cars we sell, but by the quality of every car we handpick. Our focus is strictly on sourcing low mileage vehicles with genuine ownership backgrounds, verified authorised OEM service records, and a clean history free from major accidents or flood damage.
              </p>
              <p>
                Every vehicle that enters our collection undergoes a comprehensive diagnostic and physical evaluation. From auditing service records, mileage authenticity, and ownership details to inspecting mechanical health and body integrity, we scrutinize the details that truly matter. For us, transparency is not an added benefit, it is the very foundation of our business.
              </p>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <Link href="/inventory">
                <Button className="rounded-full bg-[#111111] dark:bg-white text-white dark:text-[#111111] hover:bg-[#333333] dark:hover:bg-gray-200 px-6 py-3 text-[11px] uppercase tracking-[0.16em] font-semibold transition-all duration-300 group inline-flex flex-row items-center justify-center gap-2 shadow-xl min-h-[42px]">
                  <span>EXPLORE INVENTORY</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform shrink-0" size={14} />
                </Button>
              </Link>
            </div>

          </motion.div>

          {/* Hero Right (Black Mercedes SUV in Dealership) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="lg:col-span-6 relative h-[320px] sm:h-[420px] md:h-[580px] w-full flex items-center justify-center lg:-mr-12"
          >
            <div className="relative w-full h-full overflow-hidden group rounded-2xl sm:rounded-3xl lg:rounded-none">
              <Image 
                src="/about-hero-glc.png" 
                alt="Polar White Mercedes-Benz GLC at AutoHeads" 
                fill 
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out"
                priority
              />
              
              {/* Soft Edge Blends */}
              <div className="absolute inset-y-0 left-0 w-20 sm:w-28 md:w-44 bg-gradient-to-r from-[#FAF8F4] dark:from-[#0B0B0C] via-[#FAF8F4]/50 dark:via-[#0B0B0C]/50 to-transparent pointer-events-none z-10" />
              <div className="absolute inset-x-0 top-0 h-16 sm:h-20 bg-gradient-to-b from-[#FAF8F4] dark:from-[#0B0B0C] to-transparent pointer-events-none z-10" />
              <div className="absolute inset-x-0 bottom-0 h-16 sm:h-20 bg-gradient-to-t from-[#FAF8F4] dark:from-[#0B0B0C] to-transparent pointer-events-none z-10" />
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. SPLIT MIDDLE CARDS (4 Pillars + Stacked Mission/Promise) */}
      <section className="py-12 px-6 lg:px-12 max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Dark Card - 4 Core Pillars */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-white dark:bg-[#131315] text-[#111111] dark:text-white p-8 md:p-12 rounded-3xl border border-[#111111]/10 dark:border-white/10 shadow-2xl flex flex-col justify-center"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#111111]/10 dark:divide-white/10">
              
              {/* Pillar 1 */}
              <div className="flex flex-col items-start pt-4 md:pt-0 pr-0 md:pr-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 border border-[#C8A45D]/30 flex items-center justify-center text-[#C8A45D] mb-5 shadow-sm">
                  <ShieldCheck size={22} />
                </div>
                <h4 className="text-xs font-bold tracking-wider uppercase font-heading text-[#111111] dark:text-white mb-2">
                  TRANSPARENCY
                </h4>
                <p className="text-[11px] text-[#111111]/60 dark:text-white/60 leading-relaxed font-light">
                  Honest communication, verified information and clear practices. No hidden stories, no misleading promises.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="flex flex-col items-start pt-4 md:pt-0 px-0 md:px-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 border border-[#C8A45D]/30 flex items-center justify-center text-[#C8A45D] mb-5 shadow-sm">
                  <Award size={22} />
                </div>
                <h4 className="text-xs font-bold tracking-wider uppercase font-heading text-[#111111] dark:text-white mb-2">
                  QUALITY
                </h4>
                <p className="text-[11px] text-[#111111]/60 dark:text-white/60 leading-relaxed font-light">
                  Uncompromising standards in every vehicle and service we offer. Excellence is never negotiable.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="flex flex-col items-start pt-4 md:pt-0 px-0 md:px-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 border border-[#C8A45D]/30 flex items-center justify-center text-[#C8A45D] mb-5 shadow-sm">
                  <Users size={22} />
                </div>
                <h4 className="text-xs font-bold tracking-wider uppercase font-heading text-[#111111] dark:text-white mb-2">
                  EXPERTISE
                </h4>
                <p className="text-[11px] text-[#111111]/60 dark:text-white/60 leading-relaxed font-light">
                  Driven by automotive enthusiasts and skilled professionals with a genuine passion for automobiles.
                </p>
              </div>

              {/* Pillar 4 */}
              <div className="flex flex-col items-start pt-4 md:pt-0 pl-0 md:pl-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 border border-[#C8A45D]/30 flex items-center justify-center text-[#C8A45D] mb-5 shadow-sm">
                  <Handshake size={22} />
                </div>
                <h4 className="text-xs font-bold tracking-wider uppercase font-heading text-[#111111] dark:text-white mb-2">
                  TRUST
                </h4>
                <p className="text-[11px] text-[#111111]/60 dark:text-white/60 leading-relaxed font-light">
                  Building lasting relationships through integrity, accountability and a commitment to customer peace of mind.
                </p>
              </div>

            </div>
          </motion.div>

          {/* Right Stacked Cards - Mission & Promise */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Card 01 - OUR MISSION */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="bg-white dark:bg-[#131315] text-[#111111] dark:text-white p-6 sm:p-8 rounded-3xl border border-[#111111]/10 dark:border-white/10 shadow-xl relative overflow-hidden flex-1 flex flex-col justify-center"
            >
              <span className="font-mono text-7xl text-[#111111]/5 dark:text-white/5 font-extrabold absolute right-6 top-3 pointer-events-none">
                01
              </span>
              
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#C8A45D]/10 border border-[#C8A45D]/30 flex items-center justify-center text-[#C8A45D] shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-xs font-mono text-[#C8A45D] uppercase tracking-widest font-semibold">
                  OUR MISSION
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-heading font-semibold text-[#111111] dark:text-white mb-3 pl-0 sm:pl-14">
                Building a More Transparent Automotive Industry.
              </h3>
              
              <div className="space-y-2.5 text-xs md:text-sm text-[#111111]/70 dark:text-white/70 font-light leading-relaxed pl-0 sm:pl-14">
                <p>
                  At Autoheads, our mission is to challenge the lack of transparency in the automotive industry and create an environment where customers can make every automotive decision with confidence and peace of mind.
                </p>
                <p>
                  We believe honesty, quality and professional standards should be at the heart of every automotive business. Our commitment is to raise these standards across the industry through ethical practices, dependable services and customer first experiences.
                </p>
                <p>
                  Over the next decade, we aim to expand Autoheads into multiple automotive verticals, including professional bodyshops, mechanical workshops, premium detailing studios and specialised automotive services, bringing every aspect of automotive care under one trusted brand.
                </p>
                <p>
                  Our mission is not simply to grow a business. It is to contribute towards a better automotive ecosystem where transparency becomes the standard, quality becomes the commitment and customer peace of mind becomes the priority.
                </p>
              </div>
            </motion.div>

            {/* Card 02 - OUR PROMISE */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-white dark:bg-[#131315] text-[#111111] dark:text-white p-6 sm:p-8 rounded-3xl border border-[#111111]/10 dark:border-white/10 shadow-xl relative overflow-hidden flex-1 flex flex-col justify-center"
            >
              <span className="font-mono text-7xl text-[#111111]/5 dark:text-white/5 font-extrabold absolute right-6 top-3 pointer-events-none">
                02
              </span>

              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#C8A45D]/10 border border-[#C8A45D]/30 flex items-center justify-center text-[#C8A45D] shrink-0">
                  <Award size={20} />
                </div>
                <span className="text-xs font-mono text-[#C8A45D] uppercase tracking-widest font-semibold">
                  OUR PROMISE
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-heading font-semibold text-[#111111] dark:text-white mb-3 pl-0 sm:pl-14">
                Your Trust. Our Responsibility.
              </h3>
              
              <div className="space-y-2.5 text-xs md:text-sm text-[#111111]/70 dark:text-white/70 font-light leading-relaxed pl-0 sm:pl-14">
                <p>
                  At Autoheads, we promise to put our customers' interests before everything else. We are committed to honest communication, complete transparency and uncompromising quality in every vehicle, product and service we offer.
                </p>
                <p>
                  We will never compromise on our standards for the sake of a sale, hide important information or make promises we cannot stand behind.
                </p>
                <p>
                  From the vehicles we select to the services we deliver, every decision will reflect our commitment to integrity, professionalism and customer satisfaction.
                </p>
                <p>
                  We promise to stand behind what we offer, be transparent in what we deliver and earn your trust through every experience. Because at Autoheads, your peace of mind is not just our promise, it is our responsibility.
                </p>
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* 3. 5-COLUMN COUNTER & STATISTICS BAR (Matching Reference Mockup 100%) */}
      <section className="py-12 px-6 lg:px-12 max-w-[1600px] mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-[#131315] border border-[#111111]/10 dark:border-white/10 rounded-2xl p-6 md:p-8 shadow-xl"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 items-center">
            
            {/* Stat 1 */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl border border-[#C8A45D]/40 bg-[#C8A45D]/10 text-[#C8A45D] flex items-center justify-center shrink-0">
                <Car size={22} />
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-[#111111] dark:text-white">200+</div>
                <div className="text-[10px] text-[#111111]/60 dark:text-white/60 uppercase tracking-widest">CHECK POINTS</div>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl border border-[#C8A45D]/40 bg-[#C8A45D]/10 text-[#C8A45D] flex items-center justify-center shrink-0">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-[#111111] dark:text-white">100%</div>
                <div className="text-[10px] text-[#111111]/60 dark:text-white/60 uppercase tracking-widest">VERIFIED VEHICLES &amp; DOCUMENTS</div>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl border border-[#C8A45D]/40 bg-[#C8A45D]/10 text-[#C8A45D] flex items-center justify-center shrink-0">
                <Users size={22} />
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-[#111111] dark:text-white">1000+</div>
                <div className="text-[10px] text-[#111111]/60 dark:text-white/60 uppercase tracking-widest">HAPPY CUSTOMERS</div>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl border border-[#C8A45D]/40 bg-[#C8A45D]/10 text-[#C8A45D] flex items-center justify-center shrink-0">
                <Star size={22} />
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-[#111111] dark:text-white">4.9/5</div>
                <div className="text-[10px] text-[#111111]/60 dark:text-white/60 uppercase tracking-widest">CUSTOMERS RATING</div>
              </div>
            </div>

          </div>
        </motion.div>
      </section>

    </div>
  );
}
