import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-primary text-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-display font-bold">Fitness Life Studio</h3>
          <p className="text-white/60 leading-relaxed max-w-xs">
            Un approccio umano al fitness. Ti accompagniamo nel tuo percorso di benessere con cura, professionalità e passione.
          </p>
          <div className="flex space-x-4">
            <Instagram className="w-6 h-6 text-brand-accent cursor-pointer" />
            <Facebook className="w-6 h-6 text-brand-accent cursor-pointer" />
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-lg font-display font-bold text-brand-accent">Contattati</h4>
          <ul className="space-y-4 text-white/80">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-brand-accent shrink-0 mt-1" />
              <span>Via delle Magnolie 24, 00184 Roma, Italia</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-brand-accent shrink-0" />
              <span>+39 06 1234567</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-brand-accent shrink-0" />
              <span>info@fitnesslifestudio.it</span>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-lg font-display font-bold text-brand-accent">Orari</h4>
          <ul className="space-y-2 text-white/80">
            <li className="flex justify-between border-b border-white/10 pb-2">
              <span>Lun - Ven</span>
              <span>07:00 - 22:00</span>
            </li>
            <li className="flex justify-between border-b border-white/10 pb-2">
              <span>Sabato</span>
              <span>09:00 - 18:00</span>
            </li>
            <li className="flex justify-between">
              <span>Domenica</span>
              <span>Chiuso</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-center text-white/40 text-sm">
        <p>© 2026 Fitness Life Studio. Tutti i diritti riservati.</p>
        <p className="mt-2 italic">
          ⚠️ Questo sito è un esempio a scopo dimostrativo. Tutte le informazioni sono fittizie.
        </p>
      </div>
    </footer>
  );
};
