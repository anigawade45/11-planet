import React from 'react';
import '../css/Login.css';
import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';
import useLogin from '../hooks/useLogin';
import LoginForm from '../components/LoginForm';

const Login = () => {
  const {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    isLoading,
    handleSubmit
  } = useLogin();

  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center p-4 relative overflow-hidden bg-white dark:bg-dsb-1 selection:bg-neon-cyan selection:text-white transition-colors duration-700">
      
      {/* Ultra-Premium Background Effects (Aurora/Glass) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid opacity-10 dark:opacity-20 pointer-events-none" />
        
        {/* Light Mode Specific Aurora Orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-400/20 dark:bg-neon-cyan/20 blur-[120px] rounded-full animate-pulse pointer-events-none mix-blend-multiply dark:mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-emerald-400/20 dark:bg-primary/20 blur-[120px] rounded-full animate-float pointer-events-none mix-blend-multiply dark:mix-blend-screen animation-delay-2000" />
        <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-purple-400/20 dark:bg-bs/10 blur-[100px] rounded-full animate-pulse pointer-events-none mix-blend-multiply dark:mix-blend-screen animation-delay-4000" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100, damping: 20 }}
        className="w-full max-w-[480px] z-10 relative"
      >
        <div className="unified-card p-10 md:p-12 border-border/40 shadow-[0_20px_80px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_100px_-20px_rgba(0,0,0,0.6)] group">
          
          {/* Logo & Header */}
          <div className="text-center mb-10 relative">
            <motion.div 
              whileHover={{ rotate: 10, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-20 h-20 bg-linear-to-br from-dsb-2 via-primary to-neon-cyan rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-primary/30 border border-white/20 p-[2px]"
            >
              <div className="w-full h-full rounded-[22px] bg-white/10 dark:bg-dsb-1 backdrop-blur-md flex items-center justify-center">
                <Rocket className="text-white dark:text-neon-cyan w-9 h-9" />
              </div>
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 uppercase leading-none text-foreground dark:text-white">
              <span className="text-gradient-primary">Admin</span> Access
            </h1>
            <p className="text-muted-foreground text-xs font-black uppercase tracking-[0.3em] flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Systems Online
            </p>
          </div>

          <LoginForm
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            isLoading={isLoading}
            handleSubmit={handleSubmit}
          />

          {/* Footer */}
          <div className="mt-10 text-center text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground/40 border-t border-border/40 pt-6">
            &copy; 2026 11-Planet Galactic Solutions
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
