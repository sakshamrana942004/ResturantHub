import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, KeyRound, ArrowLeft, Send } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';

const ForgotPassword = () => {
  const { forgotPassword } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [resetUrl, setResetUrl] = useState('');
  const [toast, setToast] = useState({ isOpen: false, message: '', type: 'info' });

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const res = await forgotPassword(data.email);
      if (res.success) {
        setResetSent(true);
        if (res.resetUrl) {
          setResetUrl(res.resetUrl);
        }
        setToast({ isOpen: true, message: 'Password reset instructions sent!', type: 'success' });
      }
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'Failed to send reset email. Please try again.';
      setToast({ isOpen: true, message: errMsg, type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 relative overflow-hidden bg-ambient-grid">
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
        className="w-full max-w-md"
      >
        <div className="p-8 sm:p-10 rounded-3xl glass-card shadow-glass relative z-10">
          
          <div className="text-center space-y-3 mb-8">
            <div className="inline-flex p-3 rounded-2xl bg-gradient-to-tr from-brand-600 to-pink-500 text-white shadow-glow mb-2">
              <KeyRound className="w-7 h-7" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white light:text-slate-900">
              Reset Password
            </h1>
            <p className="text-sm text-slate-400 light:text-slate-600">
              Enter your email address and we'll send you a password reset link
            </p>
          </div>

          {!resetSent ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <Input
                label="Registered Email"
                type="email"
                placeholder="owner@restaurant.com"
                icon={Mail}
                error={errors.email?.message}
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                    message: 'Please enter a valid email address'
                  }
                })}
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                isLoading={isLoading}
                icon={Send}
              >
                Send Reset Link
              </Button>
            </form>
          ) : (
            <div className="space-y-6 text-center">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                <p className="text-sm font-semibold">Reset instructions sent!</p>
                <p className="text-xs mt-1 text-slate-300">
                  Please check your inbox. If you are running locally in dev mode, click the direct link below:
                </p>
              </div>

              {resetUrl && (
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-left">
                  <p className="text-xs text-slate-400 mb-1 font-mono">Dev Quick Link:</p>
                  <a
                    href={resetUrl}
                    className="text-xs text-brand-400 underline break-all hover:text-brand-300 font-mono"
                  >
                    {resetUrl}
                  </a>
                </div>
              )}

              <Button
                onClick={() => setResetSent(false)}
                variant="secondary"
                size="md"
                className="w-full"
              >
                Try Another Email
              </Button>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-slate-800/80 light:border-slate-200 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Sign In
            </Link>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
