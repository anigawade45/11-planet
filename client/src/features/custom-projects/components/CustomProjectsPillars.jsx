import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { customProjectsPillars } from '../data/customProjectsData';

const CustomProjectsPillars = () => (
  <section className="grid grid-cols-1 md:grid-cols-3 gap-8" aria-label="Custom project service pillars">
    {customProjectsPillars.map((item, i) => {
      const Icon = item.icon;
      return (
        <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
          className="p-8 rounded-3xl bg-card border border-border hover:border-primary/50 hover:shadow-lg dark:hover:shadow-primary/5 transition-all duration-300 hover:scale-[1.02] text-card-foreground">
          <div className="p-4 bg-muted/50 rounded-2xl w-fit mb-6 border border-border" aria-hidden="true"><Icon className={`w-8 h-8 ${item.iconColor}`} /></div>
          <h2 className="text-2xl font-bold mb-3 text-foreground">{item.title}</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
        </motion.div>
      );
    })}
  </section>
);

export default CustomProjectsPillars;
