'use client';
import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Coverage() {
  const container = useRef();

  useGSAP(() => {
    // Parallax on the background KØBENHAVN text
    gsap.to('.coverage-bg-text', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
      x: -200,
      ease: 'none'
    });

    // Content fade up
    gsap.fromTo('.coverage-content > *', 
      { y: 30, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.coverage-content',
          start: 'top 80%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      }
    );

    // Image pop
    gsap.fromTo('.coverage-image', 
      { scale: 0.9, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.coverage-image',
          start: 'top 80%',
        },
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'power3.out'
      }
    );
  }, { scope: container, dependencies: [] });

  const areas = ["København K", "Frederiksberg", "Vesterbro", "Nørrebro", "Østerbro", "Amager", "Valby", "Hvidovre", "Rødovre", "Gladsaxe"];

  return (
    <section ref={container} className="bg-brand-light py-24 px-4 sm:px-8 relative overflow-hidden flex flex-col justify-center min-h-[600px]">
      
      {/* Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-5 select-none z-0">
        <h2 className="coverage-bg-text text-[250px] font-black tracking-tighter text-brand-dark whitespace-nowrap">
          KØBENHAVN
        </h2>
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left - Text */}
        <div className="coverage-content">
          <p className="text-brand-green font-bold text-sm tracking-wider uppercase mb-3 flex items-center gap-2">
            <span className="w-8 h-px bg-brand-green"></span> Områder
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-brand-dark mb-6">
            Vi kører til <span className="text-brand-green">hele København</span> og omegn
          </h2>
          <p className="text-brand-muted text-lg mb-10 max-w-lg">
            Uanset om du bor i en lejlighed på Vesterbro, en villa i Hellerup eller driver virksomhed i Sydhavnen, så kommer vi gerne forbi og giver et uforpligtende tilbud på dit nye badeværelse.
          </p>
          
          <div className="flex flex-wrap gap-3">
            {areas.map((area, index) => (
              <div key={index} className="bg-white text-gray-500 text-sm font-medium px-4 py-2 rounded-full border border-gray-200 flex items-center gap-2 shadow-sm hover:border-brand-green hover:text-brand-dark transition-colors cursor-default">
                {area} <span className="text-gray-300">→</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Right - Image */}
        <div className="coverage-image relative justify-self-center lg:justify-self-end w-full max-w-md">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] border-4 border-white">
            <Image 
              src="/assets/2A7D5159-0FB6-40C9-91BB-59758098AC61.jpeg" 
              alt="Håndværker på opgave i hovedstaden" 
              fill 
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-brand-dark/80 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border border-white/20">
              På opgave i hovedstaden
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-green/10 rounded-full blur-2xl -z-10"></div>
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-dark/5 rounded-full blur-2xl -z-10"></div>
        </div>
      </div>
    </section>
  );
}
