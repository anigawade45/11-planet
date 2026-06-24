import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FuzzyText from '@/components/FuzzyText';
import { Button } from '@/components/ui/button';
import { MoveLeft } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import useSEO from '@/hooks/useSEO';

const NotFound = () => {
    const { theme } = useTheme();

    useSEO(
        'Page Not Found',
        'The requested page could not be found on 11-Planet. Navigate back to the homepage to explore courses, projects, and internships.'
    );

    return (
        <motion.main
            className="notfound-container"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className="notfound-content">
                {/* Large 404 with Fuzzy Effect */}
                <FuzzyText
                    baseIntensity={0.2}
                    hoverIntensity={0.8}
                    fuzzRange={25}
                    color={theme === 'dark' ? "#6c96a2" : "#03314c"}
                    fontSize="clamp(6rem, 20vw, 15rem)"
                    fontWeight={900}
                >
                    404
                </FuzzyText>

                {/* Message */}
                <div className="notfound-message-wrapper">
                    <h2 className="notfound-title">
                        Lost in Space?
                    </h2>
                    <p className="notfound-description">
                        The coordinates you entered don't exist in this galaxy. Let's get you back to base.
                    </p>
                </div>

                {/* Back Button */}
                <div className="mt-12">
                    <Link to="/">
                        <Button
                            id="notfound-home-button"
                            size="lg"
                            className="notfound-btn group"
                        >
                            {/* Gradient Background Reveal */}
                            <span className="absolute inset-0 bg-linear-to-br from-primary via-afb to-bs opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>

                            {/* Shimmer Effect */}
                            <span className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out z-10"></span>

                            <div className="relative z-20 flex items-center text-foreground group-hover:text-primary-foreground transition-colors duration-300">
                                <MoveLeft className="mr-3 h-6 w-6 group-hover:-translate-x-2 transition-transform duration-500" />
                                <span>Return to Homepage</span>
                            </div>
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10 opacity-30">
                <div className="notfound-bg-glow-1"></div>
                <div className="notfound-bg-glow-2"></div>
            </div>
        </motion.main>
    );
};

export default NotFound;
