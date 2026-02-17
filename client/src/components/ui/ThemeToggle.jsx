import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { Button } from '@/components/ui/button';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="relative rounded-full transition-all duration-500 
                       hover:bg-muted focus-visible:ring-1 
                       focus-visible:ring-primary h-10 w-10 
                       flex items-center justify-center overflow-hidden"
            aria-label="Toggle theme"
        >
            {/* Sun Icon */}
            <Sun
                className={`h-5 w-5 transition-all duration-500 absolute
                ${theme === 'dark'
                        ? 'rotate-0 scale-100 text-orange-500 dark:text-orange-400'
                        : 'rotate-90 scale-0 text-muted-foreground'
                    }`}
            />

            {/* Moon Icon */}
            <Moon
                className={`h-5 w-5 transition-all duration-500 absolute
                ${theme === 'light'
                        ? 'rotate-0 scale-100 text-sky-600 dark:text-sky-400'
                        : '-rotate-90 scale-0 text-muted-foreground'
                    }`}
            />

            <span className="sr-only">Toggle theme</span>
        </Button>
    );
};

export default ThemeToggle;