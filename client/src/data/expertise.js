import {
    Code2,
    Cpu,
    BookOpen,
    Microscope,
    Briefcase,
    Printer,
} from 'lucide-react';

export const expertises = [
    {
        title: "Software Solutions",
        description: "Full-stack development, cloud architecture, and enterprise software solutions.",
        icon: Code2,
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&q=80",
        technologies: ["React", "Node.js", "AWS", "Python", "Docker"],
        tag: "Development"
    },
    {
        title: "Hardware & Embedded",
        description: "IoT devices, FPGA programming, PCB design, and embedded systems engineering.",
        icon: Cpu,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&q=80",
        technologies: ["Arduino", "Raspberry Pi", "FPGA", "PCB Design", "STM32"],
        tag: "Engineering"
    },
    {
        title: "Student Projects",
        description: "Mini projects, final year capstone, and innovative academic solutions.",
        icon: BookOpen,
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&q=80",
        technologies: ["Web Apps", "Blockchain", "Mobile Apps", "loT", "AI/ML"],
        tag: "Academic"
    },
    {
        title: "Research & PhD",
        description: "Advanced research support, paper implementation, and academic excellence.",
        icon: Microscope,
        image: "https://images.unsplash.com/photo-1506784881475-0e408bbca849?w=600&auto=format&q=80",
        technologies: ["Deep Learning", "Data Science", "Computer Vision", "Simulation", "NLP"],
        tag: "Research"
    },
    {
        title: "Business Solutions",
        description: "Enterprise applications, digital transformation, and scalable systems.",
        icon: Briefcase,
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&auto=format&q=80",
        technologies: ["SaaS", "CRM", "ERP", "Analytics", "Automation"],
        tag: "Enterprise"
    },
    {
        title: "3D Printing",
        description: "Additive manufacturing, custom prototyping, 3D CAD modeling, and industrial printing solutions.",
        icon: Printer,
        image: "https://images.unsplash.com/photo-1615840287214-7fe58a8b668f?w=600&auto=format&q=80",
        technologies: ["FDM/SLA", "CAD Modeling", "Rapid Prototyping", "Slicing Software", "PLA/ABS"],
        tag: "Prototyping"
    }
];
