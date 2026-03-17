import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export const CoachAntonio = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="sticky top-32 lg:order-2"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=1974" 
                alt="Antonio Coach" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12 lg:order-1"
          >
            <div>
              <span className="text-brand-accent font-bold uppercase tracking-widest text-sm">Co-Founder & Bodybuilding Expert</span>
              <h1 className="text-6xl font-display font-bold text-brand-primary mt-4">Antonio</h1>
            </div>

            <div className="relative p-8 bg-brand-primary/5 rounded-2xl border-l-4 border-brand-primary">
              <Quote className="absolute top-4 right-4 w-10 h-10 text-brand-primary/10" />
              <p className="text-xl font-display text-brand-primary/80 leading-relaxed">
                "Non forzo mai nessuno a migliorare. Il mio compito è aiutarti a trovare la motivazione interna che ti spinga a volerlo fare da solo."
              </p>
            </div>

            <div className="space-y-8 text-brand-primary/80 leading-relaxed text-lg">
              <h3 className="text-2xl font-display font-bold text-brand-primary">Chi Sono</h3>
              <p>
                Sono Antonio, co-fondatore di Fitness Life Studio. La mia missione è portare l'eccellenza tecnica del bodybuilding e della nutrizione in un contesto umano e accessibile. Credo che la forza fisica sia il riflesso di una mente disciplinata.
              </p>
              
              <h3 className="text-2xl font-display font-bold text-brand-primary">Il Mio Approccio</h3>
              <p>
                Il mio metodo combina rigore scientifico e intelligenza emotiva. Non credo nelle urla o nella pressione eccessiva. Invece, lavoro per sviluppare in te il "mindset" corretto: quello che ti rende consapevole dei tuoi progressi e affamato di miglioramento.
              </p>
              <p>
                Specializzato in ricomposizione corporea e condizionamento fisico, ti guido passo dopo passo attraverso allenamenti intelligenti che massimizzano i risultati minimizzando il rischio di infortuni.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
              <div className="p-6 border border-brand-primary/10 rounded-xl">
                <h4 className="font-bold mb-2">Specializzazioni</h4>
                <ul className="text-sm space-y-1 text-brand-primary/60">
                  <li>• Bodybuilding & Hypertrophy</li>
                  <li>• Nutrizione Sportiva</li>
                  <li>• Condizionamento Atletico</li>
                </ul>
              </div>
              <div className="p-6 border border-brand-primary/10 rounded-xl">
                <h4 className="font-bold mb-2">Formazione</h4>
                <ul className="text-sm space-y-1 text-brand-primary/60">
                  <li>• Laurea in Scienze Motorie</li>
                  <li>• Certificazione IFBB Specialist</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
