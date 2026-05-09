import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-brand-dark pt-20 pb-8 px-4 sm:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Logo & Info */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-sm bg-brand-green flex items-center justify-center">
                <span className="text-brand-dark font-bold text-xl leading-none">B</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-white font-bold text-xl tracking-tight">Badeværelse</span>
                <span className="text-brand-green font-semibold text-sm -mt-1 tracking-tight">København</span>
              </div>
            </Link>
            
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Autoriseret VVS-installatørvirksomhed med speciale i udskiftning, montering og bygning af badeværelser i hovedstadsområdet. Fokus på sikkerhed, faste priser og ærligt håndværk.
            </p>
            
            <div className="text-gray-500 text-sm space-y-1">
              <p>CVR: <span className="text-gray-400">12 34 56 78</span></p>
              <p>Aut.nr: <span className="text-gray-400">12345</span></p>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-6">Ydelser</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="#ydelser" className="hover:text-brand-green transition-colors">Totalrenovering</Link></li>
              <li><Link href="#ydelser" className="hover:text-brand-green transition-colors">VVS & Installation</Link></li>
              <li><Link href="#ydelser" className="hover:text-brand-green transition-colors">Flisearbejde</Link></li>
              <li><Link href="#ydelser" className="hover:text-brand-green transition-colors">Mikrocement</Link></li>
              <li><Link href="#ydelser" className="hover:text-brand-green transition-colors">Erhvervsløsninger</Link></li>
            </ul>
          </div>
          
          {/* Areas */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-6">Områder</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><span className="hover:text-white transition-colors cursor-default">København K</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Frederiksberg</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Amager</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Nørrebro & Østerbro</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Gentofte & Lyngby</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Hvidovre & Rødovre</span></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-6">Kontakt</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="tel:70123456" className="hover:text-brand-green transition-colors">70 12 34 56</a></li>
              <li><a href="mailto:kontakt@badevaerelse-kbh.dk" className="hover:text-brand-green transition-colors">kontakt@badevaerelse-kbh.dk</a></li>
              <li className="pt-2 text-gray-500">Hverdage: 07-17</li>
              <li className="text-gray-500">Døgnvagt: ved akut nedbrud</li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Badeværelse København - alle rettigheder forbeholdt</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Privatlivspolitik</Link>
            <Link href="#" className="hover:text-white transition-colors">Handelsbetingelser</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
