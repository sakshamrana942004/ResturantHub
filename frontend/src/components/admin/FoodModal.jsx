import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { X, Sparkles, Upload, Save, CheckCircle2, Flame, Leaf } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import api from '../../services/api';

const FoodModal = ({ isOpen, onClose, editingItem, categories = [], onSuccess, currency = '$' }) => {
  const [submitting, setSubmitting] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [imagePreviews, setImagePreviews] = useState([]);

  const { register, handleSubmit, setValue, watch, reset } = useForm({
    defaultValues: {
      category: '',
      name: '',
      description: '',
      price: '',
      discountPrice: '',
      isVeg: true,
      spicyLevel: 'Mild',
      isAvailable: true,
      isPopular: false,
      isRecommended: false,
      tags: '',
      keywords: ''
    }
  });

  const dishNameWatch = watch('name');

  useEffect(() => {
    if (editingItem) {
      setValue('category', editingItem.category?._id || editingItem.category || '');
      setValue('name', editingItem.name || '');
      setValue('description', editingItem.description || '');
      setValue('price', editingItem.price || '');
      setValue('discountPrice', editingItem.discountPrice || '');
      setValue('isVeg', editingItem.isVeg);
      setValue('spicyLevel', editingItem.spicyLevel || 'Mild');
      setValue('isAvailable', editingItem.isAvailable);
      setValue('isPopular', editingItem.isPopular);
      setValue('isRecommended', editingItem.isRecommended);
      setValue('tags', editingItem.tags ? editingItem.tags.join(', ') : '');
      setValue('keywords', editingItem.keywords ? editingItem.keywords.join(', ') : '');
      setImagePreviews(editingItem.images || []);
    } else {
      reset({
        category: categories[0]?._id || '',
        name: '',
        description: '',
        price: '',
        discountPrice: '',
        isVeg: true,
        spicyLevel: 'Mild',
        isAvailable: true,
        isPopular: false,
        isRecommended: false,
        tags: '',
        keywords: ''
      });
      setImagePreviews([]);
    }
  }, [editingItem, categories, setValue, reset]);

  // AI Menu Copilot Trigger inside Modal
  const handleAiCopywrite = async () => {
    if (!dishNameWatch) {
      alert('Please type a Dish Name first to run AI Copilot!');
      return;
    }
    setAiGenerating(true);
    try {
      const res = await api.post('/ai/generate-menu-item', { dishName: dishNameWatch });
      if (res.data.success) {
        const { aiGenerated } = res.data;
        setValue('description', aiGenerated.description);
        setValue('spicyLevel', aiGenerated.suggestedSpicyLevel);
        setValue('isVeg', aiGenerated.isVeg);
        if (aiGenerated.suggestedTags) setValue('tags', aiGenerated.suggestedTags.join(', '));
        if (aiGenerated.suggestedKeywords) setValue('keywords', aiGenerated.suggestedKeywords.join(', '));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAiGenerating(false);
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const previews = files.map((file) => URL.createObjectURL(file));
      setImagePreviews(previews);
    }
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('category', data.category);
      formData.append('name', data.name);
      formData.append('description', data.description || '');
      formData.append('price', data.price);
      formData.append('discountPrice', data.discountPrice || 0);
      formData.append('isVeg', data.isVeg);
      formData.append('spicyLevel', data.spicyLevel);
      formData.append('isAvailable', data.isAvailable);
      formData.append('isPopular', data.isPopular);
      formData.append('isRecommended', data.isRecommended);
      formData.append('tags', data.tags);
      formData.append('keywords', data.keywords);

      const fileInput = document.getElementById('food-images-input');
      if (fileInput && fileInput.files.length > 0) {
        for (let i = 0; i < fileInput.files.length; i++) {
          formData.append('images', fileInput.files[i]);
        }
      }

      if (editingItem) {
        await api.put(`/menu/${editingItem._id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await api.post('/menu', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      alert('Failed to save food item. Check required fields.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl p-6 sm:p-8 rounded-3xl glass-card border border-white/10 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto my-8"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">
            {editingItem ? 'Edit Food Item' : 'Add New Food Item'}
          </h3>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          
          {/* Category & Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Category
              </label>
              <select
                className="w-full py-2.5 px-3.5 rounded-xl glass-input text-sm font-medium text-white bg-slate-900 border-slate-700"
                {...register('category', { required: true })}
              >
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Dish Name"
              placeholder="e.g. Truffle Mushroom Burger"
              {...register('name', { required: true })}
            />
          </div>

          {/* AI Copywriter Button */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-brand-600/20 to-pink-500/20 border border-brand-500/30">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-400 animate-spin" />
              <span className="text-xs font-semibold text-brand-300">
                Let AI write appetizing description & auto-fill spicy level
              </span>
            </div>
            <Button
              type="button"
              variant="glass"
              size="sm"
              isLoading={aiGenerating}
              onClick={handleAiCopywrite}
            >
              Run AI Copilot
            </Button>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              placeholder="Appetizing description of ingredients, flavor profile..."
              className="w-full p-3.5 rounded-xl glass-input text-sm text-white placeholder-slate-400 resize-none"
              {...register('description')}
            />
          </div>

          {/* Pricing & Discount */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label={`Regular Price (${currency})`}
              type="number"
              step="0.01"
              placeholder="14.99"
              {...register('price', { required: true })}
            />

            <Input
              label={`Discounted Price (${currency}) - Optional`}
              type="number"
              step="0.01"
              placeholder="12.99"
              {...register('discountPrice')}
            />
          </div>

          {/* Veg / Non-Veg & Spicy Level */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Dietary Preference
              </label>
              <select
                className="w-full py-2.5 px-3.5 rounded-xl glass-input text-sm font-medium text-white bg-slate-900 border-slate-700"
                {...register('isVeg')}
              >
                <option value="true">🟢 Veg (Vegetarian)</option>
                <option value="false">🔴 Non-Veg (Contains Meat/Poultry)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Spicy Level
              </label>
              <select
                className="w-full py-2.5 px-3.5 rounded-xl glass-input text-sm font-medium text-white bg-slate-900 border-slate-700"
                {...register('spicyLevel')}
              >
                <option value="Mild">🌶️ Mild</option>
                <option value="Medium">🌶️🌶️ Medium</option>
                <option value="Hot">🌶️🌶️🌶️ Hot</option>
                <option value="Extra Spicy">🔥 Extra Spicy</option>
              </select>
            </div>
          </div>

          {/* Badges & Availability Toggles */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800 cursor-pointer">
              <input type="checkbox" className="rounded text-brand-600" {...register('isAvailable')} />
              <span className="text-xs font-semibold text-slate-300">Available</span>
            </label>
            <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800 cursor-pointer">
              <input type="checkbox" className="rounded text-brand-600" {...register('isPopular')} />
              <span className="text-xs font-semibold text-amber-300">Popular ⭐</span>
            </label>
            <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800 cursor-pointer">
              <input type="checkbox" className="rounded text-brand-600" {...register('isRecommended')} />
              <span className="text-xs font-semibold text-emerald-300">Recommended 👑</span>
            </label>
          </div>

          {/* Multiple Image Upload */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
              Upload Images (Select up to 5)
            </label>
            {imagePreviews.length > 0 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {imagePreviews.map((img, i) => (
                  <img key={i} src={img} alt="Preview" className="w-16 h-16 rounded-xl object-cover border border-slate-700 shrink-0" />
                ))}
              </div>
            )}
            <input
              id="food-images-input"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              className="w-full text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-brand-600/20 file:text-brand-300"
            />
          </div>

          {/* Submit Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <Button type="button" variant="glass" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={submitting} icon={Save}>
              Save Food Item
            </Button>
          </div>

        </form>
      </motion.div>
    </div>
  );
};

export default FoodModal;
