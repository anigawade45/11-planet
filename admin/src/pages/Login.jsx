import React, { useState, useEffect } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, Rocket, Loader2, ArrowRight } from 'lucide-react';
import { useAdminAuth } from '@/context/AdminAuthContext';
import adminApi from '@/lib/adminApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { getUserInitials } from '@/lib/utils';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, isAuthenticated } = useAdminAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await adminApi.post('/admin/login', { email, password });
      
      if (response.data.success) {
        const { token, admin } = response.data;
        login(token, { 
          name: admin.username, 
          email: admin.email,
          avatar: getUserInitials(admin.username) 
        });
        toast.success('Welcome back, Commander!');
      } else {
        toast.error('Invalid credentials. Please try again.');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error(error.response?.data?.message || 'Something went wrong. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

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

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 relative">
            <div className="space-y-2 group/field">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2 group-focus-within/field:text-primary transition-colors">Commander Email</label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50 group-focus-within/field:text-primary transition-colors z-10" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@11planet.com"
                  className="pl-14 h-14 bg-black/5 dark:bg-white/5 border-transparent focus:border-primary/50 focus:ring-4 focus:ring-primary/10 rounded-2xl text-foreground dark:text-white placeholder:text-muted-foreground/40 transition-all text-sm font-bold shadow-inner"
                  required
                />
              </div>
            </div>

            <div className="space-y-2 group/field">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2 group-focus-within/field:text-primary transition-colors">Access Key</label>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50 group-focus-within/field:text-primary transition-colors z-10" />
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="pl-14 pr-14 h-14 bg-black/5 dark:bg-white/5 border-transparent focus:border-primary/50 focus:ring-4 focus:ring-primary/10 rounded-2xl text-foreground dark:text-white placeholder:text-muted-foreground/40 transition-all text-sm font-bold shadow-inner"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-foreground dark:hover:text-white transition-colors z-10"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-14 mt-4 rounded-2xl bg-linear-to-r from-dsb-2 via-primary to-neon-cyan hover:scale-[1.02] text-white font-black text-sm uppercase tracking-[0.2em] shadow-[0_10px_30px_rgba(0,224,255,0.3)] hover:shadow-[0_15px_40px_rgba(0,224,255,0.5)] active:scale-95 transition-all relative overflow-hidden group/btn border-none"
            >
              <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_2s_infinite] pointer-events-none" />
              {isLoading ? (
                <div className="flex items-center gap-3 relative z-10">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Authorizing...</span>
                </div>
              ) : (
                <span className="relative z-10 flex items-center gap-2">
                  Establish Connection <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                </span>
              )}
            </Button>
          </form>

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
