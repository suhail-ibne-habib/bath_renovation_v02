'use client';
import React, { useRef } from 'react';
import { Settings, Wrench, PenTool, LayoutGrid } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const container = useRef();

  useGSAP(() => {
    gsap.fromTo('.service-header > *', 
      { y: 30, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.service-header',
          start: 'top 80%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      }
    );

    gsap.fromTo('.service-card', 
      { y: 50, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 75%',
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      }
    );
  }, { scope: container, dependencies: [] });

  const services = [
    {
      id: "01",
      title: "Totalrenovering",
      description: "Står dit gamle badeværelse for skud? Vi håndterer hele processen fra nedrivning til det færdige resultat. Du får ét samlet tilbud og én fast kontaktperson gennem hele forløbet.",
      icon: <LayoutGrid className="text-brand-dark" size={24} />
    },
    {
      id: "02",
      title: "VVS & Installation",
      description: "Skal du have flyttet rør, installeret nyt toilet eller gulvvarme? Vores autoriserede VVS-installatører sikrer, at alt bliver udført lovligt og i højeste kvalitet.",
      icon: <Settings className="text-brand-dark" size={24} />
    },
    {
      id: "03",
      title: "Flisearbejde",
      description: "Mange ældre badeværelser har utidssvarende fliser. Vi udfører præcist flisearbejde og mikrocement, der giver rummet et moderne og eksklusivt udtryk.",
      icon: <PenTool className="text-brand-dark" size={24} />
    },
    {
      id: "04",
      title: "Erhverv & Boligforeninger",
      description: "Vi løser opgaver for ejendomsadministratorer, boligforeninger og virksomheder. Aftaler kan etableres som rammeaftale med servicebesøg og samlet fakturering.",
      icon: <Wrench className="text-brand-dark" size={24} />
    }
  ];

  return (
    <section id="ydelser" ref={container} className="bg-brand-light py-24 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="service-header text-center mb-16">
          <p className="text-brand-green font-bold text-sm tracking-wider uppercase mb-3">Ydelser</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-brand-dark mb-6">
            Det laver vi i <span className="text-brand-green">København</span>
          </h2>
          <p className="text-brand-muted text-lg max-w-2xl mx-auto">
            Fra mindre opgaver i lejligheden til komplette installationer i nybyggede etageejendomme - vi har specialiseret os i alt, der har med badeværelser at gøre.
          </p>
        </div>

        <div className="services-grid grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div key={service.id} className="service-card bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300 group">
              <div className="flex items-center justify-between mb-8">
                <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center bg-gray-50 group-hover:border-brand-green group-hover:bg-brand-green/10 transition-colors">
                  {service.icon}
                </div>
                <span className="text-gray-300 font-bold text-sm">{service.id} / Ydelse</span>
              </div>
              
              <h3 className="text-xl font-bold text-brand-dark mb-4">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
