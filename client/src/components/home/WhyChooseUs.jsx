import React from 'react'
import "@/css/why-choose-us.css";
import ShinyText from "@/components/ShinyText";

// Feature data with simplified structure
const features = [
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="7" />
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
            </svg>
        ),
        title: "Expert Guidance",
        description: "Industry veterans and academic experts with years of experience across multiple domains."
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
        title: "Industry + Academic Focus",
        description: "Perfect blend of real-world implementation and academic requirements."
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
            </svg>
        ),
        title: "End-to-End Support",
        description: "24/7 assistance from concept to deployment, including documentation and maintenance."
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
            </svg>
        ),
        title: "Real-World Implementation",
        description: "Production-ready solutions that work in real business environments."
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
            </svg>
        ),
        title: "Quality Assurance",
        description: "Rigorous testing and quality checks to ensure flawless project delivery."
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
        ),
        title: "Latest Technologies",
        description: "Cutting-edge tools and frameworks to keep you ahead of the curve."
    }
];

const WhyChooseUs = () => {
    return (
        <div className="relative w-full bg-transparent transition-colors duration-300 pt-12 md:pt-20 pb-2 md:pb-4">
            <div className="text-center mb-6 md:mb-16 relative z-10 px-4">
                <h1 className="text-3xl md:text-7xl font-black mb-2 md:mb-4 dark:text-white text-black leading-tight animate-fade-in">
                    Why Choose 11planets
                </h1>
                <p className="section-subtitle">
                    <ShinyText
                        text="The ultimate partner for your technology journey"
                        disabled={false}
                        speed={3}
                        className="section-subtitle"
                    />
                </p>
            </div>

            <div className="container mx-auto px-2 md:px-4 pb-0">
                <div className="grid grid-cols-2 md:grid-cols-2 gap-3 md:gap-8 max-w-7xl mx-auto">
                    {features.map((feature, index) => (
                        <div key={index}
                            className="group card-reveal-fill unified-card p-4 md:p-10 flex flex-col items-center text-center justify-center min-h-[170px] md:min-h-[320px] hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_50px_rgba(0,224,255,0.1)]">
                            <div className="icon-container p-3 md:p-5 rounded-xl md:rounded-2xl bg-primary/10 border border-primary/20 shadow-[0_0_10px_rgba(0,224,255,0.1)] mb-3 md:mb-8 text-primary transition-all duration-500 relative z-10">
                                <div className="scale-75 md:scale-100">{feature.icon}</div>
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-sm md:text-3xl font-bold mb-1 md:mb-4 text-foreground transition-colors duration-300 leading-tight">{feature.title}</h3>
                                <p className="text-[10px] md:text-lg text-muted-foreground leading-tight md:leading-relaxed transition-colors duration-300 line-clamp-2 md:line-clamp-none">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default WhyChooseUs
