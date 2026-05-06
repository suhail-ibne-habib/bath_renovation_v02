'use client';
import React, { useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Pricing() {
  const container = useRef();

  useGSAP(() => {
    // Header animation
    gsap.fromTo('.pricing-header > *', 
      { y: 30, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.pricing-header',
          start: 'top 80%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      }
    );

    // Left column (Prices)
    gsap.fromTo('.pricing-left', 
      { x: -30, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.pricing-content',
          start: 'top 75%',
        },
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
      }
    );

    // Right column (Included)
    gsap.fromTo('.pricing-right > *', 
      { x: 30, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.pricing-content',
          start: 'top 75%',
        },
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      }
    );
  }, { scope: container, dependencies: [] });

  const prices = [
    { name: "Lille badeværelse (op til 4 kvm)", price: "Fra 85.000 kr." },
    { name: "Standard badeværelse (4-8 kvm)", price: "Fra 125.000 kr." },
    { name: "Stort badeværelse (over 8 kvm)", price: "Fra 169.000 kr." },
    { name: "Mikrocement overflader", price: "Fra 18.500 kr." },
    { name: "Udskiftning af sanitet", price: "Efter tilbud" }
  ];

  const included = [
    { title: "Komplet projektledelse", desc: "Vi styrer hele processen fra start til slut" },
    { title: "Autoriseret VVS & El", desc: "Alt arbejde udføres af autoriserede fagmænd" },
    { title: "Kvalitetsmaterialer", desc: "Kun godkendte og gennemtestede materialer" },
    { title: "Vådrumssikring", desc: "Udført efter alle gældende regler og standarder" },
    { title: "Kvalitetssikringsrapport", desc: "Med billeddokumentation af skjulte installationer" },
    { title: "Bortskaffelse", desc: "Af alt byggeaffald på miljømæssig forsvarlig vis" }
  ];

  return (
    <section id="priser" ref={container} className="bg-brand-dark py-24 px-4 sm:px-8 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="pricing-header mb-16">
          <p className="text-brand-green font-bold text-sm tracking-wider uppercase mb-3">Priser</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Hvad koster et <span className="text-brand-green">nyt badeværelse</span>?
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl font-light">
            Prisen afhænger af størrelse, materialevalg og om der skal laves nye rørføringer. Nedenstående er typiske prisintervaller for badeværelser i København.
          </p>
        </div>

        <div className="pricing-content grid lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Left - Price List */}
          <div className="pricing-left">
            <div className="inline-block bg-brand-green text-brand-dark text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-6">
              Vejledende
            </div>
            <h3 className="text-2xl font-bold text-white mb-8">Priser - totalrenovering</h3>
            
            <div className="space-y-4">
              {prices.map((item, index) => (
                <div key={index} className="flex justify-between items-center border-b border-white/10 pb-4">
                  <span className="text-gray-300 font-medium">{item.name}</span>
                  <span className="text-brand-green font-bold">{item.price}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 bg-[#153424] border border-brand-green/20 rounded-xl p-6">
              <p className="text-sm text-gray-300">
                <strong className="text-white">Bemærk:</strong> Endelig pris afhænger af besigtigelse og dine specifikke behov. Særlige materialevalg som eksklusive fliser eller specialinventar tillægges efter ønske.
              </p>
            </div>
          </div>
          
          {/* Right - Included */}
          <div className="pricing-right">
            <h3 className="text-2xl font-bold text-white mb-8">Hvad er inkluderet?</h3>
            <p className="text-gray-400 text-sm mb-8">
              Når du får et badeværelse lavet af os, indeholder prisen alt det nødvendige - ingen skjulte tillæg eller overraskelser i bunden af fakturaen.
            </p>
            
            <div className="space-y-6">
              {included.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <CheckCircle2 className="text-brand-green shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-10">
              <a href="#tilbud" className="inline-flex bg-brand-green hover:bg-brand-green-hover text-brand-dark font-bold px-8 py-4 rounded-full transition-all duration-300 items-center gap-2">
                Få et præcist tilbud →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
