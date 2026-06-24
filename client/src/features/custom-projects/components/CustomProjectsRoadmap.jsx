import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { customProjectsStages } from '../data/customProjectsData';

const CustomProjectsRoadmap = () => (
  <section className="space-y-12" aria-labelledby="custom-projects-roadmap-heading">
    <div className="text-center space-y-4">
      <h2 id="custom-projects-roadmap-heading" className="text-3xl md:text-5xl font-black tracking-tight text-foreground">Development Stages</h2>
      <p className="text-muted-foreground text-sm md:text-base font-medium max-w-xl mx-auto">Our structured approach to taking your custom design requirements to a fully verified prototype.</p>
    </div>
    <ol className="grid grid-cols-1 lg:grid-cols-5 gap-6 list-none" aria-label="Custom project development stages">
      {customProjectsStages.map((stage, i) => (
        <motion.li key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
          className="relative p-6 rounded-2xl bg-card border border-border flex flex-col justify-between min-h-[260px] group hover:bg-muted/30 hover:border-primary/30 transition-all duration-300">
          <div className="text-4xl font-black text-foreground/10 group-hover:text-primary/20 transition-colors" aria-hidden="true">{stage.num}</div>
          <div className="space-y-3 mt-8">
            <h3 className="text-lg font-bold text-foreground tracking-tight">{stage.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{stage.desc}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  </section>
);

export default CustomProjectsRoadmap;
