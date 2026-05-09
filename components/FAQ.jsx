'use client';
import React, { useState, useRef } from 'react';
import { Plus, Minus } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FAQ() {
  const container = useRef();

  useGSAP(() => {
    gsap.fromTo('.faq-header > *', 
      { y: 30, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.faq-header',
          start: 'top 80%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      }
    );

    gsap.fromTo('.faq-item', 
      { y: 20, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.faq-list',
          start: 'top 75%',
        },
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      }
    );
  }, { scope: container, dependencies: [] });

  const faqs = [
    {
      question: "Hvor lang tid tager det at renovere et badeværelse?",
      answer: "En totalrenovering af et standard badeværelse tager typisk 3-4 uger fra start til slut. Tiden afhænger dog af omfanget, tørretider for materialer og eventuelle ændringer i rørføring."
    },
    {
      question: "Hvornår skal jeg overveje at renovere mit badeværelse?",
      answer: "Hvis du oplever løse fliser, revner i fuger, problemer med afløb eller skjoldede lofter/vægge, kan det være tegn på fugtproblemer. Derudover vælger mange at renovere for at modernisere udtrykket eller forbedre funktionaliteten."
    },
    {
      question: "Skal jeg være hjemme, når I arbejder?",
      answer: "Nej, det er ikke nødvendigt. De fleste af vores kunder giver os en nøgle, så vi kan arbejde mens de er på job. Vi sørger naturligvis for at dække ordentligt af og rydde pænt op hver dag."
    },
    {
      question: "Kan jeg selv stå for nedrivningen for at spare penge?",
      answer: "Ja, i nogle tilfælde kan du selv stå for nedrivningen. Det er dog vigtigt, at det gøres korrekt for ikke at beskadige installationer. Vi rådgiver gerne om, hvad du selv kan lave, og hvad der kræver autorisation."
    },
    {
      question: "Giver I garanti på arbejdet?",
      answer: "Ja, som autoriseret VVS-installatør er vi dækket af garantiordninger, og vi yder naturligvis fuld garanti på alt vores håndværk og de materialer, vi leverer."
    }
  ];

  const [openIndex, setOpenIndex] = useState(1);

  return (
    <section id="faq" ref={container} className="bg-brand-dark py-24 px-4 sm:px-8 border-y border-white/5">
      <div className="max-w-3xl mx-auto">
        <div className="faq-header text-center mb-16">
          <p className="text-brand-green font-bold text-sm tracking-wider uppercase mb-3">FAQ</p>
          <h2 className="text-4xl font-bold text-white mb-6">
            Spørgsmål om <span className="text-brand-green">badeværelser</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Her er svar på det, vi oftest bliver spurgt om. Mangler du svar på noget? Ring eller skriv - vi tager altid en uforpligtende snak.
          </p>
        </div>

        <div className="faq-list space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item border rounded-lg transition-colors duration-300 overflow-hidden ${
                openIndex === index 
                  ? 'border-brand-green/30 bg-[#153424]' 
                  : 'border-white/10 bg-[#0f291c] hover:border-white/20'
              }`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <h3 className="text-white font-semibold pr-8">{faq.question}</h3>
                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${
                  openIndex === index 
                    ? 'border-brand-green text-brand-dark bg-brand-green' 
                    : 'border-white/20 text-brand-green'
                }`}>
                  {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 text-gray-400 text-sm leading-relaxed border-t border-brand-green/10 mt-2">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
