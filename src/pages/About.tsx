import { motion } from 'motion/react';

export const About = () => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold text-brand-primary mb-8">
            Oltre la performance, <br />
            <span className="text-brand-accent">il tuo benessere.</span>
          </h1>
          <p className="text-xl text-brand-primary/70 leading-relaxed">
            Fitness Life Studio non è solo una palestra. È un progetto nato dalla visione di creare uno spazio dove ogni persona possa sentirsi valorizzata, ascoltata e guidata con cura.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-8">
            <h2 className="text-3xl font-display font-bold">La Nostra Filosofia</h2>
            <div className="space-y-6 text-brand-primary/80 leading-relaxed">
              <p>
                Crediamo che il fitness sia uno strumento per migliorare la qualità della vita, non un fine basato solo sull'estetica o sulla forza bruta. Ogni corpo è diverso, ogni storia è unica.
              </p>
              <p>
                Nel nostro studio di Roma, l'allenamento è cucito su misura per te. Che tu voglia ritrovare la forma, scaricare lo stress o prepararti per una sfida atletica, troverai un ambiente positivo e privo di giudizio.
              </p>
              <p>
                La nostra missione è aiutarti a costruire un corpo sano e una mente resiliente, in uno spazio che ispira energia e serenità.
              </p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1590487988256-9ed24133863e?auto=format&fit=crop&q=80&w=2070" 
              alt="Training Area" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="aspect-square rounded-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=2069" alt="Gym 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="aspect-square rounded-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1600881333168-2ef49b341f30?auto=format&fit=crop&q=80&w=2069" alt="Gym 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="aspect-square rounded-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1623874228601-f4193c7b1818?auto=format&fit=crop&q=80&w=2070" alt="Gym 3" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </div>
  );
};
