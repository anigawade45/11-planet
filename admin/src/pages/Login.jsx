import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, Rocket, Loader2 } from 'lucide-react';
import { useAdminAuth } from '@/context/AdminAuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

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
      // Simulation of API call as per Module 5 requirements
      // In real scenario: const { data } = await adminApi.post('/admin/login', { email, password });
      // On success: login(data.token, data.admin);
      
      // Artificial delay for demo
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (email === 'admin@11planet.com' && password === 'admin123') {
        login('fake-jwt-token', { 
          name: 'Raj Nikam', 
          email: 'admin@11planet.com',
          avatar: 'RN' 
        });
        toast.success('Welcome back, Admin!');
      } else {
        toast.error('Invalid credentials. Please try again.');
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dsb-1 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-cyan blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary blur-[120px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-[440px] z-10"
      >
        <div className="bg-dsb-2/40 backdrop-blur-2xl border border-white/10 rounded-[40px] p-8 md:p-10 shadow-2xl overflow-hidden relative group">
          <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent pointer-events-none opacity-50" />
          
          {/* Logo & Header */}
          <div className="text-center mb-10 relative">
            <div className="w-16 h-16 bg-linear-to-br from-primary to-bs rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-neon-cyan/10 group-hover:scale-110 transition-transform duration-500">
              <Rocket className="text-neon-cyan w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Admin Portal</h1>
            <p className="text-gray-400 text-sm">Sign in to manage 11-Planet ecosystem</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 relative">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group/input">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within/input:text-primary transition-colors" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@11planet.com"
                  className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-gray-600 focus:ring-primary/20 transition-all text-base"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Secret Password</label>
              <div className="relative group/input">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within/input:text-primary transition-colors" />
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-12 pr-12 h-14 bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-gray-600 focus:ring-primary/20 transition-all text-base"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-medium text-gray-500">
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition-colors">
                <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 checked:bg-primary transition-all" />
                Remember Me
              </label>
              <button type="button" className="hover:text-primary transition-colors">Forgot Password?</button>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg shadow-lg shadow-primary/20 active:scale-95 transition-all relative overflow-hidden group/btn"
            >
              <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_2s_infinite] pointer-events-none" />
              {isLoading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                "Authorize Access"
              )}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center text-xs text-gray-500">
            &copy; 2026 11-Planet Innovation & Solutions.
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
