import {
    Code2,
    Cpu,
    BookOpen,
    Microscope,
    Briefcase,
    Shield,
} from 'lucide-react';

export const expertises = [
    {
        title: "IT Solutions",
        description: "Full-stack development, cloud architecture, and enterprise software solutions.",
        icon: Code2,
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000&q=80",
        technologies: ["React", "Node.js", "AWS", "Python", "Docker"],
        tag: "Development"
    },
    {
        title: "Hardware & Embedded",
        description: "IoT devices, FPGA programming, PCB design, and embedded systems engineering.",
        icon: Cpu,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&q=80",
        technologies: ["Arduino", "Raspberry Pi", "FPGA", "PCB Design", "STM32"],
        tag: "Engineering"
    },
    {
        title: "Student Projects",
        description: "Mini projects, final year capstone, and innovative academic solutions.",
        icon: BookOpen,
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80",
        technologies: ["Web Apps", "Blockchain", "Mobile Apps", "loT", "AI/ML"],
        tag: "Academic"
    },
    {
        title: "Research & PhD",
        description: "Advanced research support, paper implementation, and academic excellence.",
        icon: Microscope,
        image: "https://images.unsplash.com/photo-1506784881475-0e408bbca849?w=1000&q=80",
        technologies: ["Deep Learning", "Data Science", "Computer Vision", "Simulation", "NLP"],
        tag: "Research"
    },
    {
        title: "Business Solutions",
        description: "Enterprise applications, digital transformation, and scalable systems.",
        icon: Briefcase,
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1000&q=80",
        technologies: ["SaaS", "CRM", "ERP", "Analytics", "Automation"],
        tag: "Enterprise"
    },
    {
        title: "Cyber Security",
        description: "Protecting digital assets with advanced encryption and threat detection systems.",
        icon: Shield,
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1000&q=80",
        technologies: ["PenTesting", "Encryption", "Firewalls", "SOC", "Malware Analysis"],
        tag: "Security"
    }
];
