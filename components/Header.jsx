import React from 'react';
import Link from 'next/link';
import { Phone, CheckCircle2 } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full relative z-50">
      {/* Top Bar */}
      <div className="bg-brand-dark text-white py-2 px-4 text-xs font-medium border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brand-green" /> Autoriseret VVS-installatør</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brand-green" /> Døgnvagt i hele København</span>
          </div>
          <div>
            Ring nu: <a href="tel:70123456" className="text-brand-green hover:underline">70 12 34 56</a>
          </div>
        </div>
      </div>
      
      {/* Main Nav */}
      <div className="bg-brand-dark/95 backdrop-blur-md sticky top-0 w-full py-4 px-4 sm:px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm bg-brand-green flex items-center justify-center">
              <span className="text-brand-dark font-bold text-xl leading-none">B</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-white font-bold text-xl tracking-tight">Badeværelse</span>
              <span className="text-brand-green font-semibold text-sm -mt-1 tracking-tight">København</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-sm text-gray-300 font-medium">
            <Link href="#ydelser" className="hover:text-white transition-colors">Ydelser</Link>
            <Link href="#om-os" className="hover:text-white transition-colors">Om os</Link>
            <Link href="#proces" className="hover:text-white transition-colors">Proces</Link>
            <Link href="#priser" className="hover:text-white transition-colors">Priser</Link>
            <Link href="#faq" className="hover:text-white transition-colors">FAQ</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link 
              href="#tilbud"
              className="bg-brand-green hover:bg-brand-green-hover text-brand-dark font-bold px-6 py-2.5 rounded-full transition-all duration-300 text-sm hidden sm:block"
            >
              Få tilbud
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
