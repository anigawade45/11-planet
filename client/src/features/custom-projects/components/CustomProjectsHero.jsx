import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { Sparkles } from 'lucide-react';

const CustomProjectsHero = () => (
  <section className="text-center max-w-4xl mx-auto space-y-8 pt-8" aria-labelledby="custom-projects-hero-heading">
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase" aria-hidden="true">
      <Sparkles className="h-3.5 w-3.5" /> Custom Project Development
    </motion.div>
    <motion.h1 id="custom-projects-hero-heading" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }}
      className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-none text-foreground">
      Bring Your Unique Product Ideas to Life
    </motion.h1>
    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
      className="text-lg md:text-xl text-muted-foreground font-medium leading-relaxed max-w-3xl mx-auto">
      Whether it is an industrial prototype, a custom mechatronics setup, an AI/ML application, or a full-stack software system, we provide expert engineering mentorship and hardware-software integration blueprints.
    </motion.p>
  </section>
);

export default CustomProjectsHero;
