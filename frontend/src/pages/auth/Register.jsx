import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Store, Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';

const Register = () => {
  const { register: registerAuth } = useAuth();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState('restaurant_owner');
  const [toast, setToast] = useState({ isOpen: false, message: '', type: 'error' });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      restaurantName: '',
      phone: '',
      password: '',
      confirmPassword: ''
    }
  });

  const passwordValue = watch('password');

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const payload = {
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
        role: role,
        ...(role === 'restaurant_owner' && { restaurantName: data.restaurantName })
      };

      const res = await registerAuth(payload);
      if (res.success) {
        setToast({ isOpen: true, message: 'Account created successfully! Redirecting...', type: 'success' });
        setTimeout(() => {
          navigate('/dashboard');
        }, 1200);
      }
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'Registration failed. Please try again.';
      setToast({ isOpen: true, message: errMsg, type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 relative overflow-hidden bg-ambient-grid py-12">
      {/* Background Orbs */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-pink-500/15 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />

      <Toast
        isOpen={toast.isOpen}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, isOpen: false }))}
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-lg"
      >
        <div className="p-8 sm:p-10 rounded-3xl glass-card shadow-glass relative z-10">
          
          {/* Header */}
          <div className="text-center space-y-2 mb-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white light:text-slate-900">
              Start Your Restaurant SaaS
            </h1>
            <p className="text-sm text-slate-400 light:text-slate-600">
              Create your account to launch your digital QR menu & ordering system
            </p>
          </div>

          {/* Role Toggle Selector */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-800 mb-6">
            <button
              type="button"
              onClick={() => setRole('restaurant_owner')}
              className={`py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                role === 'restaurant_owner'
                  ? 'bg-brand-600 text-white shadow-glow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Store className="w-4 h-4" />
              Restaurant Owner
            </button>
            <button
              type="button"
              onClick={() => setRole('customer')}
              className={`py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                role === 'customer'
                  ? 'bg-brand-600 text-white shadow-glow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <User className="w-4 h-4" />
              Food Customer
            </button>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Full Name"
              placeholder="Chef John Doe"
              icon={User}
              error={errors.name?.message}
              {...register('name', { required: 'Name is required' })}
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="john@gourmetkitchen.com"
              icon={Mail}
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                  message: 'Please enter a valid email'
                }
              })}
            />

            {role === 'restaurant_owner' && (
              <Input
                label="Restaurant Name"
                placeholder="Gourmet Bistro & Grill"
                icon={Store}
                error={errors.restaurantName?.message}
                {...register('restaurantName', { required: 'Restaurant name is required' })}
              />
            )}

            <Input
              label="WhatsApp / Phone Number"
              placeholder="+1 (555) 019-2834"
              icon={Phone}
              error={errors.phone?.message}
              {...register('phone', { required: 'Phone number is required' })}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                icon={Lock}
                error={errors.password?.message}
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Min 6 characters'
                  }
                })}
              />

              <Input
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                icon={Lock}
                error={errors.confirmPassword?.message}
                {...register('confirmPassword', {
                  required: 'Please confirm password',
                  validate: (val) => val === passwordValue || 'Passwords do not match'
                })}
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <p className="text-xs text-slate-400">
                14-day free trial included. No credit card required.
              </p>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-4"
              isLoading={isLoading}
              icon={ArrowRight}
            >
              Create Account & Launch
            </Button>
          </form>

          {/* Footer Link */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 light:border-slate-200 text-center">
            <p className="text-sm text-slate-400 light:text-slate-600">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-brand-400 hover:text-brand-300 light:text-brand-600 transition-colors"
              >
                Sign In
              </Link>
            </p>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default Register;
