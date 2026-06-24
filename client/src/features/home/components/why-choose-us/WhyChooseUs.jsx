import { features } from "@/features/home/data/whyChooseUs";
import "./why-choose-us.css";
import ShinyText from "@/components/ShinyText";

const WhyChooseUs = () => {
    return (
        <div className="relative w-full bg-transparent transition-colors duration-300 pt-12 md:pt-20 pb-2 md:pb-4">
            <div className="text-center mb-6 md:mb-16 relative z-10 px-4">
                <h2 className="text-3xl md:text-7xl font-black mb-2 md:mb-4 dark:text-white text-black leading-tight animate-fade-in">
                    Why Choose 11planets
                </h2>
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
                            <div aria-hidden="true" className="icon-container p-3 md:p-5 rounded-xl md:rounded-2xl bg-primary/10 border border-primary/20 shadow-[0_0_10px_rgba(0,224,255,0.1)] mb-3 md:mb-8 text-primary transition-all duration-500 relative z-10">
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
