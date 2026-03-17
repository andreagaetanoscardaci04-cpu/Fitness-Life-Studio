import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export const CoachLucia = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="sticky top-32"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=1974" 
                alt="Lucia Coach" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div>
              <span className="text-brand-accent font-bold uppercase tracking-widest text-sm">Wellness & Mindset Coach</span>
              <h1 className="text-6xl font-display font-bold text-brand-primary mt-4">Lucia</h1>
            </div>

            <div className="relative p-8 bg-brand-accent/5 rounded-2xl border-l-4 border-brand-accent">
              <Quote className="absolute top-4 right-4 w-10 h-10 text-brand-accent/10" />
              <p className="text-xl font-display text-brand-primary/80 leading-relaxed">
                "Il mio obiettivo non è solo farti sudare, ma aiutarti a scoprire quanto sei forte, dentro e fuori. L'allenamento è un atto di amore verso se stessi."
              </p>
            </div>

            <div className="space-y-8 text-brand-primary/80 leading-relaxed text-lg">
              <h3 className="text-2xl font-display font-bold text-brand-primary">Chi Sono</h3>
              <p>
                Sono Lucia e credo fermamente che il benessere fisico sia indissolubilmente legato a quello mentale. La mia carriera nel fitness è iniziata dalla passione per l'ascolto e per il supporto alle persone che spesso si sentono intimidite dall'ambiente della palestra.
              </p>
              
              <h3 className="text-2xl font-display font-bold text-brand-primary">Il Mio Approccio</h3>
              <p>
                Il mio coaching si basa sull'empatia. Ascolto le tue difficoltà, le tue paure e i tuoi desideri. Non credo nei programmi standardizzati: ogni sessione è un dialogo tra me e te, dove il movimento diventa uno strumento per sentirti più sicura, supportata e fiduciosa.
              </p>
              <p>
                Mi concentro sulla postura, sulla respirazione e sulla consapevolezza corporea, assicurandomi che ogni esercizio sia eseguito con la giusta intenzione e nel rispetto dei tuoi tempi.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
              <div className="p-6 border border-brand-primary/10 rounded-xl">
                <h4 className="font-bold mb-2">Specializzazioni</h4>
                <ul className="text-sm space-y-1 text-brand-primary/60">
                  <li>• Pilates & Posturale</li>
                  <li>• Mindful Movement</li>
                  <li>• Allenamento Femminile</li>
                </ul>
              </div>
              <div className="p-6 border border-brand-primary/10 rounded-xl">
                <h4 className="font-bold mb-2">Formazione</h4>
                <ul className="text-sm space-y-1 text-brand-primary/60">
                  <li>• Certificazione Wellness Coach</li>
                  <li>• Master in Psicologia dello Sport</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
