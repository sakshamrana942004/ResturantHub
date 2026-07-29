import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  Store,
  MapPin,
  MessageSquare,
  Clock,
  DollarSign,
  Percent,
  Upload,
  Save,
  Globe,
  Image as ImageIcon,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';
import { useAuth } from '../../hooks/useAuth';
import api from '../../services/api';

const RestaurantSettings = () => {
  const { restaurant, setRestaurant } = useAuth();
  const [loading, setLoading] = useState(false);
  const [logoUploading, setLogoUploading] = useState(false);
  const [bannerUploading, setBannerUploading] = useState(false);
  const [logoPreview, setLogoPreview] = useState(restaurant?.logo || '');
  const [bannerPreview, setBannerPreview] = useState(restaurant?.banner || '');
  const [toast, setToast] = useState({ isOpen: false, message: '', type: 'success' });

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: '',
      description: '',
      address: '',
      googleMapsUrl: '',
      whatsappNumber: '',
      openingHours: '',
      deliveryCharges: 40,
      taxPercentage: 5,
      currency: '₹'
    }
  });

  // Fetch current restaurant settings on mount
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/restaurant/my-restaurant');
        if (res.data.success && res.data.restaurant) {
          const rest = res.data.restaurant;
          setValue('name', rest.name || '');
          setValue('description', rest.description || '');
          setValue('address', rest.address || '');
          setValue('googleMapsUrl', rest.googleMapsUrl || '');
          setValue('whatsappNumber', rest.whatsappNumber || '');
          setValue('openingHours', rest.openingHours || '11:00 AM - 11:00 PM');
          setValue('deliveryCharges', rest.deliveryCharges || 40);
          setValue('taxPercentage', rest.taxPercentage || 5);
          setValue('currency', rest.currency || '₹');
          if (rest.logo) setLogoPreview(rest.logo);
          if (rest.banner) setBannerPreview(rest.banner);
        }
      } catch (err) {
        console.error('[Fetch Settings Error]:', err);
      }
    };

    fetchSettings();
  }, [setValue]);

  // Handle Logo File Select & Upload
  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLogoUploading(true);
    const formData = new FormData();
    formData.append('logo', file);

    try {
      const res = await api.post('/restaurant/upload-logo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success) {
        setLogoPreview(res.data.logoUrl || res.data.logo);
        setToast({ isOpen: true, message: 'Restaurant logo updated!', type: 'success' });
      }
    } catch (err) {
      console.error(err);
      setToast({ isOpen: true, message: 'Logo upload failed. Try again.', type: 'error' });
    } finally {
      setLogoUploading(false);
    }
  };

  // Handle Banner File Select & Upload
  const handleBannerUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setBannerUploading(true);
    const formData = new FormData();
    formData.append('banner', file);

    try {
      const res = await api.post('/restaurant/upload-banner', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success) {
        setBannerPreview(res.data.bannerUrl || res.data.banner);
        setToast({ isOpen: true, message: 'Header banner image updated!', type: 'success' });
      }
    } catch (err) {
      console.error(err);
      setToast({ isOpen: true, message: 'Banner upload failed. Try again.', type: 'error' });
    } finally {
      setBannerUploading(false);
    }
  };

  // Handle Settings Update
  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await api.put('/restaurant/update', data);
      if (res.data.success) {
        setToast({ isOpen: true, message: 'Restaurant settings saved successfully!', type: 'success' });
      }
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'Failed to update settings.';
      setToast({ isOpen: true, message: errMsg, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <Toast
        isOpen={toast.isOpen}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, isOpen: false }))}
      />

      <div className="max-w-4xl mx-auto space-y-8 pb-12">
        
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Restaurant Profile & Settings
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure your brand identity, location, WhatsApp ordering line, and tax rules.
          </p>
        </div>

        {/* Media Branding Card (Logo & Banner Upload) */}
        <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/10 shadow-glass space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-brand-400" />
            Media & Brand Images
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Logo Upload Box */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Restaurant Logo
              </label>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                  {logoPreview ? (
                    <img src={logoPreview} alt="Logo" className="w-full h-full object-cover" />
                  ) : (
                    <Store className="w-8 h-8 text-slate-600" />
                  )}
                </div>
                <div className="space-y-2">
                  <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600/20 hover:bg-brand-600/30 text-brand-300 text-xs font-semibold border border-brand-500/30 transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    {logoUploading ? 'Uploading...' : 'Choose Logo'}
                    <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                  </label>
                  <p className="text-[11px] text-slate-400">Square PNG/JPG up to 5MB</p>
                </div>
              </div>
            </div>

            {/* Banner Upload Box */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Cover Header Banner
              </label>
              <div className="space-y-2">
                <div className="w-full h-24 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden shadow-inner">
                  {bannerPreview ? (
                    <img src={bannerPreview} alt="Banner" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xs text-slate-500">No cover banner uploaded</span>
                  )}
                </div>
                <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600/20 hover:bg-brand-600/30 text-brand-300 text-xs font-semibold border border-brand-500/30 transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  {bannerUploading ? 'Uploading...' : 'Choose Header Banner'}
                  <input type="file" accept="image/*" onChange={handleBannerUpload} className="hidden" />
                </label>
              </div>
            </div>

          </div>
        </div>

        {/* Main Settings Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          
          {/* General Store Details */}
          <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/10 shadow-glass space-y-5">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Store className="w-5 h-5 text-brand-400" />
              General Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label="Restaurant Name"
                placeholder="Royal Spice Restaurant & Lounge"
                icon={Store}
                error={errors.name?.message}
                {...register('name', { required: 'Restaurant name is required' })}
              />

              <Input
                label="WhatsApp Number (For Orders)"
                placeholder="+91 98765 43210"
                icon={MessageSquare}
                helperText="Formatted WhatsApp number receiving order details"
                error={errors.whatsappNumber?.message}
                {...register('whatsappNumber', { required: 'WhatsApp number is required' })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Description / Tagline
              </label>
              <textarea
                rows={3}
                placeholder="Authentic Indian delicacies, tandoori grills, rich curries, and handcrafted desserts..."
                className="w-full p-3.5 rounded-xl glass-input text-sm text-white placeholder-slate-400 resize-none"
                {...register('description')}
              />
            </div>
          </div>

          {/* Location & Opening Hours */}
          <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/10 shadow-glass space-y-5">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-pink-400" />
              Location & Hours
            </h3>

            <Input
              label="Physical Address"
              placeholder="MG Road, Cyber City, Sector 29, Gurgaon, Haryana"
              icon={MapPin}
              {...register('address')}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label="Google Maps URL"
                placeholder="https://maps.google.com/?q=..."
                icon={Globe}
                {...register('googleMapsUrl')}
              />

              <Input
                label="Opening Hours"
                placeholder="11:00 AM - 11:00 PM (Mon-Sun)"
                icon={Clock}
                {...register('openingHours')}
              />
            </div>
          </div>

          {/* Pricing, Tax & Currency Settings */}
          <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/10 shadow-glass space-y-5">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-400" />
              Currency, Delivery & Tax Rules
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* Currency Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Store Currency Symbol
                </label>
                <select
                  className="w-full py-2.5 px-3.5 rounded-xl glass-input text-sm font-medium text-white bg-slate-900 border-slate-700"
                  {...register('currency')}
                >
                  <option value="₹">INR (₹)</option>
                  <option value="$">USD ($)</option>
                  <option value="€">EUR (€)</option>
                  <option value="£">GBP (£)</option>
                  <option value="AED">AED (AED)</option>
                </select>
              </div>

              <Input
                label="Delivery Charge Amount (₹)"
                type="number"
                step="1"
                placeholder="40"
                icon={DollarSign}
                {...register('deliveryCharges')}
              />

              <Input
                label="Tax Percentage (%)"
                type="number"
                step="0.1"
                placeholder="5.0"
                icon={Percent}
                {...register('taxPercentage')}
              />

            </div>
          </div>

          {/* Submit Action Bar */}
          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              icon={Save}
              className="shadow-glow"
            >
              Save All Settings
            </Button>
          </div>

        </form>

      </div>
    </AdminLayout>
  );
};

export default RestaurantSettings;
