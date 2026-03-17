import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Contact = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h1 className="text-5xl font-display font-bold text-brand-primary mb-6">Contattaci</h1>
          <p className="text-xl text-brand-primary/60">
            Siamo qui per rispondere a ogni tua domanda. Vieni a trovarci nel nostro studio a Roma o scrivici un messaggio.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info & Form */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-brand-accent/10 rounded-full flex items-center justify-center text-brand-accent">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-bold">Indirizzo</h3>
                <p className="text-brand-primary/60">Via delle Magnolie 24,<br />00184 Roma, Italia</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-brand-accent/10 rounded-full flex items-center justify-center text-brand-accent">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="font-bold">Telefono</h3>
                <p className="text-brand-primary/60">+39 06 1234567</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-brand-accent/10 rounded-full flex items-center justify-center text-brand-accent">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-bold">Email</h3>
                <p className="text-brand-primary/60">info@fitnesslifestudio.it</p>
              </div>
            </div>

            <form className="space-y-6 p-8 bg-white rounded-2xl shadow-sm border border-brand-primary/5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nome</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-brand-primary/10 focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all" placeholder="Il tuo nome" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-brand-primary/10 focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all" placeholder="la-tua@email.it" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Messaggio</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-brand-primary/10 focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all" placeholder="Come possiamo aiutarti?"></textarea>
              </div>
              <Button className="w-full">
                Invia Messaggio <Send className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </div>

          {/* Map Placeholder */}
          <div className="space-y-8">
            <div className="aspect-square rounded-2xl overflow-hidden border border-brand-primary/10 shadow-sm">
              <iframe
                title="Mappa studio"
                src="https://www.openstreetmap.org/export/embed.html?bbox=12.452%2C41.899%2C12.473%2C41.908&layer=mapnik&marker=41.9035%2C12.4625"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
              />
            </div>
            
            <div className="p-6 bg-brand-accent/5 rounded-xl border border-brand-accent/20">
              <h4 className="font-bold mb-2 text-brand-accent">Nota Importante</h4>
              <p className="text-sm text-brand-primary/70 italic">
                ⚠️ Questo sito è un esempio dimostrativo. L'indirizzo e i contatti forniti sono fittizi e creati solo per scopi illustrativi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
