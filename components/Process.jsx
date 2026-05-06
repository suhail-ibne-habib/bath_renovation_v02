'use client';
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const container = useRef();

  useGSAP(() => {
    gsap.fromTo('.process-header > *', 
      { y: 30, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.process-header',
          start: 'top 80%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      }
    );

    gsap.fromTo('.process-step', 
      { y: 40, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 75%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'back.out(1.2)'
      }
    );
  }, { scope: container, dependencies: [] });

  const steps = [
    {
      number: "01",
      title: "Kontakt",
      description: "Du udfylder formularen eller ringer. Vi stiller et par spørgsmål om dit badeværelse, placering og dine ønsker."
    },
    {
      number: "02",
      title: "Besigtigelse",
      description: "Vi kommer ud og ser på det eksisterende badeværelse. Besigtigelsen er gratis og uforpligtende inden for ringen 2."
    },
    {
      number: "03",
      title: "Fast tilbud",
      description: "Du modtager et skriftligt tilbud med fast pris, beskrivelse af arbejdet og tidsplan - typisk inden for få dage."
    },
    {
      number: "04",
      title: "Udførelse",
      description: "Vi udfører renoveringen med fokus på kvalitet og ryddelighed. Afslutter med kvalitetskontrol og dokumentation."
    }
  ];

  return (
    <section id="proces" ref={container} className="bg-brand-light py-24 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="process-header text-center mb-16">
          <p className="text-brand-green font-bold text-sm tracking-wider uppercase mb-3">Proces</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-brand-dark mb-6">
            Sådan foregår en <br/>
            <span className="text-brand-green">badeværelsesrenovering</span>
          </h2>
          <p className="text-brand-muted text-lg max-w-2xl mx-auto">
            Når du vælger os, ved du præcis hvad der sker - fra første henvendelse til det nye badeværelse er færdigt og kontrolleret.
          </p>
        </div>

        <div className="process-grid grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="process-step bg-white rounded-2xl p-8 border border-gray-100 shadow-sm relative overflow-hidden group hover:border-brand-green transition-colors">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-green to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="text-5xl font-bold text-gray-100 mb-6 group-hover:text-brand-green/20 transition-colors">
                {step.number}
              </div>
              
              <h3 className="text-xl font-bold text-brand-dark mb-4">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
