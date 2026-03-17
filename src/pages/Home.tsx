import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { ArrowRight, FlaskConical } from 'lucide-react';

interface HomeProps {
  onPageChange: (page: string) => void;
}

export const Home = ({ onPageChange }: HomeProps) => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
        {/* Background with improved contrast */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1620188467120-5042ed1eb5da?auto=format&fit=crop&q=80&w=2070" 
            alt="Fitness Studio" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/80 via-brand-primary/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-7 text-white space-y-8"
            >
              <div className="flex items-center gap-3">
                <div className="h-px w-12 bg-brand-accent" />
                <span className="text-brand-accent text-sm font-bold uppercase tracking-[0.3em] font-display">
                  Fitness Life Studio Roma
                </span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-display font-bold leading-[1.1] tracking-tight">
                Il tuo benessere, <br />
                <span className="text-brand-accent font-light">la nostra missione.</span>
              </h1>
              
              <p className="text-xl text-white/80 max-w-xl leading-relaxed font-light">
                Scopri un approccio umano al fitness nel cuore di Roma. Allenamenti personalizzati in un ambiente accogliente e professionale.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5 pt-4">
                <Button size="lg" className="font-display tracking-wide" onClick={() => onPageChange('contact')}>
                  Inizia il tuo percorso
                </Button>
                <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white hover:text-brand-primary font-display tracking-wide" onClick={() => onPageChange('about')}>
                  Esplora lo Studio
                </Button>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <FlaskConical className="w-3.5 h-3.5 text-white/30 shrink-0" />
                <span className="text-white/30 text-xs tracking-wide">Sito dimostrativo — contenuti fittizi a scopo illustrativo</span>
              </div>
            </motion.div>

            {/* Added a secondary visual element for "order" and "quality" */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="hidden lg:block lg:col-span-5"
            >
              <div className="relative">
                <div className="absolute -inset-4 border border-brand-accent/30 rounded-2xl translate-x-4 translate-y-4" />
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&q=80&w=1975" 
                    alt="Studio Interior" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-brand-accent font-display font-bold text-sm uppercase tracking-widest mb-1">Personal Training Studio</p>
                    <p className="text-white/90 text-sm">"Riservato, esclusivo, efficace."</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-display">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-brand-accent to-transparent" />
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1594737626072-90dc274bc2bd?auto=format&fit=crop&q=80&w=1975" 
                alt="Studio Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-accent rounded-2xl -z-10 hidden md:block" />
          </div>
          
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-primary">
              Un'atmosfera che ti fa sentire <span className="text-brand-accent">a casa.</span>
            </h2>
            <p className="text-lg text-brand-primary/70 leading-relaxed">
              Fitness Life Studio nasce a Roma con l'obiettivo di creare un ambiente accogliente e professionale. Crediamo che il fitness debba essere un piacere, non un obbligo. Qui troverai spazi luminosi, attrezzature all'avanguardia e, soprattutto, persone pronte ad ascoltarti.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <h4 className="text-3xl font-display font-bold text-brand-accent">100%</h4>
                <p className="text-sm uppercase tracking-wider text-brand-primary/60">Attenzione Personale</p>
              </div>
              <div>
                <h4 className="text-3xl font-display font-bold text-brand-accent">Premium</h4>
                <p className="text-sm uppercase tracking-wider text-brand-primary/60">Ambiente & Servizi</p>
              </div>
            </div>
            <Button variant="ghost" className="group" onClick={() => onPageChange('about')}>
              Leggi di più sulla nostra filosofia <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* Coaches Preview */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-display font-bold mb-6">I Nostri Coach</h2>
            <p className="text-brand-primary/60">
              Professionisti esperti che mettono il tuo benessere al primo posto. Scopri chi ti accompagnerà nel tuo percorso.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Lucia */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => onPageChange('lucia')}
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 relative">
                <img 
                  src="https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=1974" 
                  alt="Lucia Coach" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <p className="text-white">"Il benessere inizia dalla mente."</p>
                </div>
              </div>
              <h3 className="text-2xl font-display font-bold">Lucia</h3>
              <p className="text-brand-accent font-medium uppercase tracking-widest text-xs mb-4">Wellness & Mindset Coach</p>
              <p className="text-brand-primary/70 mb-6">
                Specializzata nell'ascolto e nel supporto emotivo, Lucia ti aiuta a ritrovare fiducia in te stessa attraverso il movimento.
              </p>
              <Button variant="outline" size="sm">Vedi Profilo</Button>
            </motion.div>

            {/* Antonio */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => onPageChange('antonio')}
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 relative">
                <img 
                  src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=1974" 
                  alt="Antonio Coach" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <p className="text-white">"La disciplina è la chiave della libertà."</p>
                </div>
              </div>
              <h3 className="text-2xl font-display font-bold">Antonio</h3>
              <p className="text-brand-accent font-medium uppercase tracking-widest text-xs mb-4">Co-Founder & Bodybuilding Expert</p>
              <p className="text-brand-primary/70 mb-6">
                Con un approccio basato sulla scienza e sulla motivazione, Antonio ti guida verso la tua versione più forte.
              </p>
              <Button variant="outline" size="sm">Vedi Profilo</Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 bg-brand-primary text-white text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-serif font-bold">Pronto a trasformare la tua vita?</h2>
          <p className="text-xl text-white/70">
            Non aspettare il momento perfetto. Il momento perfetto è adesso. Unisciti alla nostra community a Roma.
          </p>
          <Button variant="secondary" size="lg" onClick={() => onPageChange('contact')}>
            Prenota la tua prima sessione
          </Button>
          <p className="text-white/30 text-xs mt-2">
            Sito dimostrativo — nessuna prenotazione reale verrà elaborata.
          </p>
        </div>
      </section>
    </div>
  );
};
