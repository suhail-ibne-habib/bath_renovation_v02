'use client';
import React, { useRef } from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const container = useRef();

  useGSAP(() => {
    // Image reveal
    gsap.fromTo('.about-image', 
      { scale: 0.9, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.about-image',
          start: 'top 80%',
        },
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'power3.out'
      }
    );

    // Badge popup
    gsap.fromTo('.about-badge', 
      { scale: 0, rotation: -10 },
      {
        scrollTrigger: {
          trigger: '.about-image',
          start: 'top 70%',
        },
        scale: 1,
        rotation: 0,
        duration: 0.6,
        ease: 'back.out(1.5)'
      }
    );

    // Text stagger
    gsap.fromTo('.about-content > *', 
      { y: 30, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.about-content',
          start: 'top 80%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      }
    );

    // Benefits stagger
    gsap.fromTo('.about-benefit', 
      { x: -20, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.about-benefits',
          start: 'top 85%',
        },
        x: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      }
    );
  }, { scope: container, dependencies: [] });

  const benefits = [
    "Autoriseret VVS-installatørvirksomhed registreret hos Sikkerhedsstyrelsen",
    "Alle installationer opbygges efter gældende DS/HD standarder",
    "Vi anvender kun godkendte kvalitetsmaterialer og komponenter",
    "Klart prisoverslag - ingen overraskelser på fakturaen",
    "Døgnvagt ved akut nedbrud eller vandskade"
  ];

  return (
    <section id="om-os" ref={container} className="bg-brand-dark py-24 px-4 sm:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column - Image */}
        <div className="relative">
          <div className="about-badge absolute top-4 left-4 bg-brand-green text-brand-dark font-bold px-4 py-2 rounded-lg z-20 shadow-lg border border-brand-green-hover">
            <div className="text-xl">15+</div>
            <div className="text-[10px] uppercase tracking-wider">År i branchen</div>
          </div>
          
          <div className="about-image relative rounded-3xl overflow-hidden aspect-[4/5] lg:aspect-square w-full shadow-2xl">
            <Image 
              src="/assets/A96A7D8D-A98D-46D5-9819-3A033FCA1950.jpeg" 
              alt="Badeværelsesrenovering København" 
              fill 
              className="object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E14]/80 to-transparent"></div>
          </div>
          
          <div className="absolute bottom-6 left-6 right-6 z-20">
            <p className="text-white italic text-lg font-medium border-l-4 border-brand-green pl-4">
              "Vi har samlet vores erfaring i én ting - at gøre dit drømmebadeværelse til virkelighed."
            </p>
          </div>
        </div>
        
        {/* Right Column - Text */}
        <div className="about-content">
          <p className="text-brand-green font-bold text-sm tracking-wider uppercase mb-3 flex items-center gap-2">
            <span className="w-8 h-px bg-brand-green"></span> Om os
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
            Badeværelset er <span className="text-brand-green">hjertet</span> i dit hjem
          </h2>
          
          <div className="space-y-6 text-gray-300 mb-10 text-lg font-light leading-relaxed">
            <p>
              Hos Badeværelse København møder du autoriserede håndværkere, der har valgt at fokusere på lige præcis den del af boligen, hvor kvalitet og æstetik forenes - badeværelset. Det er her, dagen starter og slutter, og det er her, velvære skabes.
            </p>
            <p>
              <strong className="text-white font-semibold">Vores mission er enkel.</strong> At sørge for, at husstande og virksomheder i København har et moderne, sikkert og fremtidssikret badeværelse - uanset om bygningen er fra 1880 eller 2024.
            </p>
          </div>
          
          <div className="about-benefits space-y-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="about-benefit flex items-start gap-3 border-b border-white/5 pb-4 last:border-0">
                <Check className="text-brand-green shrink-0 mt-1" size={20} />
                <p className="text-sm text-gray-200 font-medium">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
