import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react';
import Button from '../common/Button';
import Input from '../common/Input';
import { useCart } from '../../context/CartContext';
import api from '../../services/api';

const CartDrawer = ({ isOpen, onClose, restaurant }) => {
  const { cartItems, updateQuantity, removeFromCart, getSubtotal, clearCart, tableNumber } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderType, setOrderType] = useState(tableNumber ? 'dine_in' : 'delivery');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!restaurant) return null;

  const currency = restaurant.currency || '$';
  const subtotal = getSubtotal();
  const taxRate = restaurant.taxPercentage || 5;
  const taxAmount = (subtotal * taxRate) / 100;
  const deliveryFee = orderType === 'delivery' ? restaurant.deliveryCharges || 0 : 0;
  const grandTotal = subtotal + taxAmount + deliveryFee;

  const handleWhatsAppCheckout = async () => {
    if (!customerName || !customerPhone) {
      alert('Please fill in your Name and Phone Number to submit the order!');
      return;
    }

    setSubmitting(true);
    try {
      // 1. Post Order to MongoDB API
      const formattedItems = cartItems.map(({ item, quantity, specialInstructions }) => ({
        menuItem: item._id,
        name: item.name,
        price: item.discountPrice > 0 ? item.discountPrice : item.price,
        quantity,
        specialInstructions
      }));

      const res = await api.post('/orders', {
        restaurantId: restaurant.id,
        customerName,
        customerPhone,
        orderType,
        tableNumber,
        items: formattedItems,
        subtotal,
        taxAmount,
        deliveryFee,
        grandTotal
      });

      const createdOrder = res.data.order;

      // 2. Build WhatsApp Message Payload with Live Order Tracking Link
      const trackerLink = `${window.location.origin}/order-status/${createdOrder._id}`;
      
      let message = `🛒 *NEW RESTAURANT ORDER*\n`;
      message += `🔢 *Order No:* ${createdOrder.orderNumber}\n`;
      message += `🏪 *Store:* ${restaurant.name}\n`;
      message += `👤 *Customer:* ${customerName} (${customerPhone})\n`;
      message += `📌 *Type:* ${orderType.toUpperCase()} ${tableNumber ? `(Table #${tableNumber})` : ''}\n\n`;
      message += `📋 *ORDER ITEMS:*\n`;

      cartItems.forEach((c, idx) => {
        const price = c.item.discountPrice > 0 ? c.item.discountPrice : c.item.price;
        message += `${idx + 1}. *${c.item.name}* x${c.quantity} - ${currency}${(price * c.quantity).toFixed(2)}\n`;
        if (c.specialInstructions) {
          message += `   └ Note: ${c.specialInstructions}\n`;
        }
      });

      message += `\n💵 *Subtotal:* ${currency}${subtotal.toFixed(2)}`;
      message += `\n🧾 *Tax (${taxRate}%):* ${currency}${taxAmount.toFixed(2)}`;
      if (deliveryFee > 0) message += `\n🚚 *Delivery:* ${currency}${deliveryFee.toFixed(2)}`;
      message += `\n💰 *GRAND TOTAL:* ${currency}${grandTotal.toFixed(2)}\n\n`;
      message += `📍 *Track Order Live:* ${trackerLink}\n`;

      const encodedMessage = encodeURIComponent(message);
      const targetPhone = restaurant.whatsappNumber ? restaurant.whatsappNumber.replace(/[^0-9]/g, '') : '15550192834';
      
      window.open(`https://wa.me/${targetPhone}?text=${encodedMessage}`, '_blank');
      setOrderSuccess(true);
      clearCart();
    } catch (err) {
      console.error(err);
      alert('Failed to place order. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm"
          />

          {/* Sliding Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-50 h-screen w-full max-w-md bg-slate-950 border-l border-slate-800 shadow-2xl flex flex-col justify-between"
          >
            {/* Cart Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-brand-600/20 text-brand-400">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">Your Food Basket</h3>
                  <p className="text-xs text-slate-400">{cartItems.length} items added</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {orderSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="p-4 rounded-2xl bg-emerald-500/10 text-emerald-400 w-fit mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-extrabold text-white">Order Sent to Restaurant!</h3>
                  <p className="text-xs text-slate-300 max-w-xs mx-auto">
                    Your order details were recorded and sent directly to the kitchen via WhatsApp.
                  </p>
                  <Button variant="glass" size="sm" onClick={() => setOrderSuccess(false)}>
                    Start New Order
                  </Button>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <div className="p-4 rounded-2xl bg-slate-900 text-slate-600 w-fit mx-auto">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <p className="text-sm font-bold text-white">Your cart is empty</p>
                  <p className="text-xs text-slate-400">Explore the menu items and add dishes to order.</p>
                </div>
              ) : (
                cartItems.map(({ item, quantity, specialInstructions }) => {
                  const price = item.discountPrice > 0 ? item.discountPrice : item.price;
                  return (
                    <div
                      key={item._id}
                      className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3"
                    >
                      <img
                        src={item.images[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80'}
                        alt={item.name}
                        className="w-14 h-14 rounded-xl object-cover border border-slate-700 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">{item.name}</h4>
                        <p className="text-xs text-brand-400 font-extrabold">
                          {currency}{(price * quantity).toFixed(2)}
                        </p>
                        {specialInstructions && (
                          <p className="text-[10px] text-slate-400 truncate">Note: {specialInstructions}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-xl p-1">
                          <button
                            onClick={() => updateQuantity(item._id, quantity - 1)}
                            className="p-1 text-slate-400 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-white px-1">{quantity}</span>
                          <button
                            onClick={() => updateQuantity(item._id, quantity + 1)}
                            className="p-1 text-slate-400 hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="p-1.5 text-slate-500 hover:text-rose-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Cart Checkout Form & Summary */}
            {cartItems.length > 0 && !orderSuccess && (
              <div className="p-6 border-t border-slate-800 space-y-4 bg-slate-950/90 backdrop-blur-md">
                
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      placeholder="Your Name *"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                    <Input
                      placeholder="Phone Number *"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setOrderType('dine_in')}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border transition-all ${
                        orderType === 'dine_in'
                          ? 'bg-brand-600 text-white border-brand-500'
                          : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      🍽️ Dine-In
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderType('takeaway')}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border transition-all ${
                        orderType === 'takeaway'
                          ? 'bg-brand-600 text-white border-brand-500'
                          : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      🛍️ Takeaway
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderType('delivery')}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border transition-all ${
                        orderType === 'delivery'
                          ? 'bg-brand-600 text-white border-brand-500'
                          : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      🛵 Delivery
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{currency}{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Tax ({taxRate}%)</span>
                    <span>{currency}{taxAmount.toFixed(2)}</span>
                  </div>
                  {orderType === 'delivery' && (
                    <div className="flex justify-between text-slate-400">
                      <span>Delivery Fee</span>
                      <span>{currency}{deliveryFee.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-slate-800">
                    <span>Grand Total</span>
                    <span className="text-brand-400">{currency}{grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  onClick={handleWhatsAppCheckout}
                  variant="primary"
                  size="lg"
                  isLoading={submitting}
                  icon={MessageSquare}
                  className="w-full shadow-glow"
                >
                  Send Order via WhatsApp
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
