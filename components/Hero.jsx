'use client';
import React, { useRef } from 'react';
import Image from 'next/image';
import { Star, ArrowRight, Check } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Hero() {
  const container = useRef();
  
  useGSAP(() => {
    const tl = gsap.timeline();
    
    // Left column animations
    tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' })
      .from('.hero-title', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .from('.hero-text', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.6')
      .from('.hero-buttons', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .from('.hero-trust .trust-item', { 
        y: 20, 
        opacity: 0, 
        duration: 0.6, 
        stagger: 0.15,
        ease: 'power3.out' 
      }, '-=0.4')
      
      // Right column animation
      .from('.hero-form', { 
        y: 40, 
        opacity: 0, 
        duration: 1, 
        ease: 'power4.out',
        clearProps: 'all'
      }, '-=1.5');
      
  }, { scope: container, dependencies: [] });

  return (
    <section ref={container} className="bg-brand-dark relative w-full pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden px-4 sm:px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 relative z-10">
        
        {/* Left Column - Content */}
        <div className="flex flex-col justify-center">
          <div className="hero-badge inline-flex items-center gap-2 bg-[#1A3324] text-brand-green border border-brand-green/30 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider w-fit mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
            Vi tager imod nye opgaver i dag
          </div>
          
          <h1 className="hero-title text-5xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
            Nyt badeværelse <br/>
            der <span className="text-brand-green">virker</span> - i en kvalitet der varer
          </h1>
          
          <p className="hero-text text-gray-300 text-lg lg:text-xl max-w-xl mb-10 leading-relaxed font-light">
            Vi udskifter, monterer og bygger badeværelser i hele hovedstadsområdet - med fokus på sikkerhed, ærligt håndværk og et design, der holder. Få et fast tilbud i dag og et moderne badeværelse i morgen.
          </p>
          
          <div className="hero-buttons flex flex-wrap items-center gap-4 mb-16">
            <a href="#tilbud" className="bg-brand-green hover:bg-brand-green-hover text-brand-dark font-bold px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2">
              Bestil tilbud <ArrowRight size={20} />
            </a>
            <a href="tel:70123456" className="text-white border border-white/20 hover:bg-white/5 font-semibold px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2">
              <PhoneIcon /> 70 12 34 56
            </a>
          </div>
          
          {/* Trust Badges */}
          <div className="hero-trust grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
            <div className="trust-item">
              <div className="text-brand-green font-bold text-3xl mb-1">2400<span className="text-lg">+</span></div>
              <div className="text-gray-400 text-sm">Renoveringer udført</div>
            </div>
            <div className="trust-item">
              <div className="text-brand-green font-bold text-3xl mb-1 flex items-center gap-1">4,9 <Star fill="currentColor" size={24} /></div>
              <div className="text-gray-400 text-sm">Trustpilot bedømmelse</div>
            </div>
            <div className="trust-item">
              <div className="text-brand-green font-bold text-3xl mb-1 flex items-center gap-1">5<span className="text-lg">år</span></div>
              <div className="text-gray-400 text-sm">Garanti på arbejdet</div>
            </div>
          </div>
        </div>
        
        {/* Right Column - Form Card */}
        <div className="flex items-center justify-center lg:justify-end" id="tilbud">
          <div className="hero-form bg-[#0f291c] border border-white/10 rounded-2xl p-8 w-full max-w-md shadow-2xl relative">
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full overflow-hidden border-4 border-[#0f291c] shadow-lg">
              <Image src="/assets/52649106-8A08-485C-BBFB-C062C5C2FD0E.jpeg" alt="Ekspert" fill className="object-cover" />
            </div>
            
            <div className="inline-block bg-brand-green text-brand-dark text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
              Få tilbud
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2">Hurtigt og forpligtelsesfrit</h3>
            <p className="text-gray-400 text-sm mb-6">Vi vender tilbage inden for to timer på hverdage.</p>
            
            <div className="bg-[#153424] text-white p-4 rounded-lg flex items-start gap-3 mb-6 border border-brand-green/20">
              <Check className="text-brand-green shrink-0 mt-0.5" size={18} />
              <p className="text-sm font-medium">Tag et billede af dit badeværelse — så får du et hurtigere og mere præcist tilbud.</p>
            </div>
            
            <form className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1 block">Navn</label>
                <input type="text" placeholder="Dit fulde navn" className="w-full bg-[#1A3324] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-green transition-colors" />
              </div>
              
              <div>
                <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1 block">Telefon</label>
                <input type="tel" placeholder="20 12 34 56" className="w-full bg-[#1A3324] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-green transition-colors" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1 block">Hvilken opgave</label>
                  <select className="w-full bg-[#1A3324] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-green transition-colors appearance-none cursor-pointer">
                    <option>Totalrenovering</option>
                    <option>Udskiftning af fliser</option>
                    <option>Nyt inventar</option>
                    <option>VVS & Installation</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1 block">Postnummer</label>
                <input type="text" placeholder="2100" className="w-full bg-[#1A3324] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-green transition-colors" />
              </div>
              
              <div className="pt-2">
                <button type="button" className="w-full bg-brand-green hover:bg-brand-green-hover text-brand-dark font-bold px-8 py-4 rounded-xl transition-all duration-300 flex justify-center items-center gap-2 text-lg">
                  Send forespørgsel <ArrowRight size={20} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
}

