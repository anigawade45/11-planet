import React from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  Code2,
  Cpu,
  BookOpen,
  Microscope,
  Briefcase,
  Shield,
  ArrowUpRight,
  Zap
} from 'lucide-react'

const Expertise = () => {
  const expertises = [
    {
      title: "IT Solutions",
      description: "Full-stack development, cloud architecture, and enterprise software solutions.",
      icon: <Code2 className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000&q=80",
      technologies: ["React", "Node.js", "AWS", "Python", "Docker"],
      tag: "Development"
    },
    {
      title: "Hardware & Embedded",
      description: "IoT devices, FPGA programming, PCB design, and embedded systems engineering.",
      icon: <Cpu className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&q=80",
      technologies: ["Arduino", "Raspberry Pi", "FPGA", "PCB Design", "STM32"],
      tag: "Engineering"
    },
    {
      title: "Student Projects",
      description: "Mini projects, final year capstone, and innovative academic solutions.",
      icon: <BookOpen className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80",
      technologies: ["Web Apps", "Blockchain", "Mobile Apps", "loT", "AI/ML"],
      tag: "Academic"
    },
    {
      title: "Research & PhD",
      description: "Advanced research support, paper implementation, and academic excellence.",
      icon: <Microscope className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1506784881475-0e408bbca849?w=1000&q=80",
      technologies: ["Deep Learning", "Data Science", "Computer Vision", "Simulation", "NLP"],
      tag: "Research"
    },
    {
      title: "Business Solutions",
      description: "Enterprise applications, digital transformation, and scalable systems.",
      icon: <Briefcase className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1000&q=80",
      technologies: ["SaaS", "CRM", "ERP", "Analytics", "Automation"],
      tag: "Enterprise"
    },
    {
      title: "Cyber Security",
      description: "Protecting digital assets with advanced encryption and threat detection systems.",
      icon: <Shield className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1000&q=80",
      technologies: ["PenTesting", "Encryption", "Firewalls", "SOC", "Malware Analysis"],
      tag: "Security"
    }
  ]

  return (
    <section className="py-24 relative overflow-hidden bg-background dark:bg-dsb-1 transition-colors duration-300" id="expertise">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-afb/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground dark:text-white leading-tight tracking-tight mb-6"
          >

            Our Expertise
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl"
          >
            <p className="text-bs dark:text-cs text-lg font-medium leading-relaxed opacity-80 transition-colors">
              Our multidisciplinary approach blends raw engineering power with cosmic design principles to navigate the complex digital landscape.
            </p>
            <div className="h-0.5 w-24 bg-bs/40 dark:bg-cs/40 mx-auto mt-6 transition-colors" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {expertises.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative h-[380px] md:h-[420px]"
            >
              {/* Card Container */}
              <div className="relative h-full bg-card dark:bg-dsb-2/40 backdrop-blur-sm rounded-[2.5rem] overflow-hidden border-2 border-bs/20 dark:border-cs/30 transition-all duration-700 group-hover:border-bs dark:group-hover:border-cs shadow-sm dark:shadow-none hover:shadow-xl dark:hover:shadow-cs/10">

                {/* Background Image Layer */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background dark:from-dsb-1 via-transparent to-transparent opacity-60 dark:opacity-80 transition-opacity duration-700" />
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 h-full p-8 flex flex-col justify-end">

                  {/* Title & Icon (Front State) */}
                  <div className="transition-all duration-500 group-hover:translate-y-[-200%] group-hover:opacity-0">
                    <div className="w-16 h-16 rounded-2xl bg-white/80 dark:bg-dsb-2/80 backdrop-blur-md border border-bs/20 dark:border-cs/20 flex items-center justify-center text-bs dark:text-cs mb-4 shadow-lg dark:shadow-2xl transition-colors">
                      {item.icon}
                    </div>
                    <h3 className="text-3xl font-black text-foreground dark:text-white leading-none mb-2 uppercase tracking-tighter transition-colors">
                      {item.title}
                    </h3>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-bs/60 dark:text-cs/60 transition-colors">
                      {item.tag}
                    </div>
                  </div>

                  {/* Hover Details (Visible only on hover) */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end bg-card/95 dark:bg-dsb-1/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-8 group-hover:translate-y-0">

                    <div className="mb-4">
                      <h3 className="text-2xl font-black text-bs dark:text-cs mb-4 uppercase tracking-tighter transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-foreground/90 dark:text-white/90 text-base leading-relaxed font-medium transition-colors">
                        {item.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="text-[10px] font-black uppercase tracking-[0.3em] text-bs/50 dark:text-cs/50 transition-colors">
                        Technologies
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.technologies.map((tech, i) => (
                          <span key={i} className="px-3 py-1 bg-bs/5 dark:bg-white/5 border border-bs/10 dark:border-white/10 rounded-full text-xs font-bold text-bs dark:text-white/80 transition-colors">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-bs/10 dark:border-white/10 flex items-center justify-between transition-colors">
                      <button className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-foreground dark:text-white group/btn transition-colors">
                        <span>Learn more</span>
                        <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Expertise
