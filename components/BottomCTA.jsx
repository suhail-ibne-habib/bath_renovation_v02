'use client';
import React, { useRef } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BottomCTA() {
  const container = useRef();

  useGSAP(() => {
    gsap.fromTo('.cta-content > *', 
      { y: 40, opacity: 0 },
      {
        scrollTrigger: {
          trigger: container.current,
          start: 'top 80%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      }
    );
  }, { scope: container, dependencies: [] });

  return (
    <section ref={container} className="bg-brand-dark py-32 px-4 sm:px-8 relative overflow-hidden">
      
      {/* Decorative large background text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none overflow-hidden opacity-[0.03] select-none w-full">
        <h2 className="text-[200px] lg:text-[300px] font-black tracking-tighter text-brand-green whitespace-nowrap">
          BADEVÆRELSE
        </h2>
      </div>

      <div className="cta-content max-w-4xl mx-auto text-center relative z-10">
        <p className="text-brand-green font-bold text-xs tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-4">
          <span className="w-12 h-px bg-brand-green/50"></span>
          Klar til et nyt badeværelse?
          <span className="w-12 h-px bg-brand-green/50"></span>
        </p>
        
        <h2 className="text-4xl lg:text-6xl font-bold text-white mb-8 leading-tight">
          Lad os gøre dit badeværelse <br/>
          <span className="text-brand-green">smukt, funktionelt og solidt</span>
        </h2>
        
        <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Få et uforpligtende tilbud i dag. Vi vender tilbage hurtigt - og prisen, du får, er prisen, du betaler. Ikke en krone mere.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#tilbud" 
            className="w-full sm:w-auto bg-brand-green hover:bg-brand-green-hover text-brand-dark font-bold px-10 py-5 rounded-full transition-all duration-300 flex items-center justify-center gap-2 text-lg shadow-[0_0_30px_rgba(140,230,58,0.2)] hover:shadow-[0_0_40px_rgba(140,230,58,0.4)]"
          >
            Bestil tilbud nu <ArrowRight size={20} />
          </a>
          
          <a 
            href="tel:70123456" 
            className="w-full sm:w-auto text-white border border-white/20 hover:bg-white/5 font-semibold px-10 py-5 rounded-full transition-all duration-300 flex items-center justify-center gap-2 text-lg"
          >
            <Phone size={20} className="text-brand-green" /> Ring 70 12 34 56
          </a>
        </div>
      </div>
    </section>
  );
}
