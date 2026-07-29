import React, { useState } from 'react';
import { QrCode, Download, Printer, Copy, CheckCircle2, Sparkles, ExternalLink } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';
import { useAuth } from '../../hooks/useAuth';

const QrCodeGenerator = () => {
  const { restaurant } = useAuth();
  const [tableNo, setTableNo] = useState('1');
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState({ isOpen: false, message: '', type: 'success' });

  const storeSlug = restaurant?.slug || 'demo';
  const baseUrl = window.location.origin;
  const qrTargetUrl = `${baseUrl}/r/${storeSlug}${tableNo ? `?table=${tableNo}` : ''}`;

  // Public QR Code API Image URL
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
    qrTargetUrl
  )}&color=0f172a&bgcolor=ffffff`;

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(qrTargetUrl);
    setCopied(true);
    setToast({ isOpen: true, message: 'Table QR Code URL copied to clipboard!', type: 'success' });
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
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
            Table QR Code Generator
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Print QR code standees for your restaurant tables so guests can scan & order instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Controls Form */}
          <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/10 shadow-glass space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <QrCode className="w-5 h-5 text-brand-400" />
              Configure QR Code
            </h3>

            <Input
              label="Table Number / Identifier"
              placeholder="e.g. 5 or VIP Booth"
              value={tableNo}
              onChange={(e) => setTableNo(e.target.value)}
              helperText="Guests scanning this QR code will have Table # auto-filled on checkout"
            />

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Target Menu URL
              </label>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 break-all flex items-center justify-between gap-2">
                <span className="truncate">{qrTargetUrl}</span>
                <button
                  onClick={handleCopyUrl}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 shrink-0"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <a
                href={qrTargetUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 p-3 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> Preview Digital Menu
              </a>

              <Button onClick={handlePrint} variant="primary" size="md" icon={Printer} className="w-full shadow-glow">
                Print Table QR Standee
              </Button>
            </div>
          </div>

          {/* Printable Standee Card Mockup */}
          <div className="p-8 rounded-3xl bg-white text-slate-900 shadow-2xl space-y-6 text-center border-4 border-slate-100 flex flex-col items-center">
            
            <div className="space-y-1">
              <div className="px-3 py-1 rounded-full bg-brand-50 text-brand-600 font-extrabold text-xs uppercase tracking-wider inline-block">
                {restaurant?.name || 'RestaurantHub'}
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Scan to View Menu & Order
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Point your phone camera to order food directly to your table.
              </p>
            </div>

            {/* QR Code Container */}
            <div className="p-4 bg-slate-50 rounded-2xl border-2 border-slate-200 shadow-inner">
              <img
                src={qrImageUrl}
                alt="Table QR Code"
                className="w-56 h-56 object-contain rounded-xl"
              />
            </div>

            {/* Table Badge */}
            <div className="px-6 py-2 rounded-2xl bg-slate-900 text-white font-extrabold text-lg shadow-md">
              TABLE #{tableNo || '1'}
            </div>

            <p className="text-[11px] text-slate-400 font-semibold">
              Powered by RestaurantHub SaaS • Digital Menu System
            </p>

          </div>

        </div>

      </div>
    </AdminLayout>
  );
};

export default QrCodeGenerator;
