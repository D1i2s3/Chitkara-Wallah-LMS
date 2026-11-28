// PaymentGatewayModal: Razorpay / Stripe styled modal for PW batch enrollment
// Developed by Nishi Dhiman (Roll: 2410991293)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api/client.js';
import { useAuth } from '../../context/AuthContext.js';
import confetti from 'canvas-confetti';
import {
  X,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Building2,
  Zap,
  CheckCircle,
  Tag,
  ArrowRight,
  Lock,
  QrCode,
  Sparkles,
  Info
} from 'lucide-react';

export interface CoursePaymentData {
  _id: string;
  title: string;
  thumbnail: string;
  price: number;
  discountPrice?: number;
  category?: string;
  targetExam?: string;
  slug?: string;
}

interface PaymentGatewayModalProps {
  course: CoursePaymentData | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const PaymentGatewayModal: React.FC<PaymentGatewayModalProps> = ({
  course,
  isOpen,
  onClose,
  onSuccess
}) => {
  const navigate = useNavigate();
  const { user, openAuthModal } = useAuth();

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'wallet'>('upi');
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('4532 8901 2345 6789');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('888');
  const [cardName, setCardName] = useState(user?.name || 'Dishant Soni');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  // Coupon state
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  // Payment execution state: 'idle' | 'processing' | 'success'
  const [paymentState, setPaymentState] = useState<'idle' | 'processing' | 'success'>('idle');
  const [txnId, setTxnId] = useState('');

  if (!isOpen || !course) return null;

  const basePrice = course.discountPrice && course.discountPrice > 0 ? course.discountPrice : course.price;
  const couponDiscount = appliedCoupon ? appliedCoupon.discount : 0;
  const finalPrice = Math.max(0, basePrice - couponDiscount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    if (code === 'CWDIWALI' || code === 'FIRST500' || code === 'ALAKH500' || code === 'CHITKARA' || code === 'CHITKARA10') {
      const discountAmount = Math.min(500, Math.floor(basePrice * 0.2));
      setAppliedCoupon({ code, discount: discountAmount });
      setCouponCode('');
    } else if (code === 'EARLYBIRD' || code === 'WALLAH20') {
      const discountAmount = Math.min(1000, Math.floor(basePrice * 0.15));
      setAppliedCoupon({ code, discount: discountAmount });
      setCouponCode('');
    } else if (code === 'TOPPER100') {
      setAppliedCoupon({ code, discount: 100 });
      setCouponCode('');
    } else {
      setCouponError('Invalid coupon code. Try: CWDIWALI or FIRST500');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
  };

  const handleProcessPayment = async () => {
    if (!user) {
      onClose();
      openAuthModal();
      return;
    }

    setPaymentState('processing');

    const generatedTxnId = `CW-RZP-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 899 + 100)}`;
    setTxnId(generatedTxnId);

    // Simulate 2 seconds of bank verification & 3D secure authentication
    setTimeout(async () => {
      try {
        const res = await api.post('/enrollments', {
          courseId: course._id,
          paymentId: generatedTxnId,
          amountPaid: finalPrice,
          paymentMethod
        });

        if (res.data.success) {
          setPaymentState('success');

          // Trigger festive confetti explosion!
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });

          if (onSuccess) onSuccess();

          // Auto-redirect to My Batches after 3 seconds
          setTimeout(() => {
            onClose();
            setPaymentState('idle');
            navigate('/my-batches');
          }, 3000);
        } else {
          setPaymentState('idle');
          alert(res.data.message || 'Payment verification failed');
        }
      } catch (err: any) {
        setPaymentState('idle');
        alert(err.response?.data?.message || 'Payment transaction failed. Please retry.');
      }
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col md:flex-row max-h-[92vh]">

        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={paymentState === 'processing'}
          className="absolute top-4 right-4 z-30 p-2 text-slate-400 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors disabled:opacity-50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* ---------------- LEFT PANEL: ORDER SUMMARY ---------------- */}
        <div className="w-full md:w-5/12 bg-slate-50 p-6 md:p-8 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col justify-between">
          <div className="space-y-6">
            
            {/* Branding Header */}
            <div className="flex items-center space-x-2">
              <span className="w-8 h-8 rounded-xl bg-pw-primary text-white font-black flex items-center justify-center text-sm shadow">
                CW
              </span>
              <div>
                <h3 className="font-black text-sm text-slate-900 tracking-tight">CHITKARA WALLAH PAY</h3>
                <div className="flex items-center space-x-1 text-[10px] text-emerald-600 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>256-Bit SSL Encrypted Checkout</span>
                </div>
              </div>
            </div>

            {/* Course Card Preview */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 relative">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 px-2.5 py-0.5 bg-amber-500 text-slate-950 font-black text-[10px] rounded-full shadow">
                  {course.targetExam || course.category || 'BATCH'}
                </span>
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-900 leading-snug line-clamp-2">
                  {course.title}
                </h4>
                <p className="text-[11px] text-slate-500 mt-1 flex items-center space-x-1">
                  <span>Full Course Access</span>
                  <span>•</span>
                  <span>Daily DPPs</span>
                  <span>•</span>
                  <span>Certificates</span>
                </p>
              </div>
            </div>

            {/* Coupon Code Section */}
            <div>
              {appliedCoupon ? (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2 text-emerald-800 font-bold">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>Coupon "{appliedCoupon.code}" Applied!</span>
                  </div>
                  <button
                    onClick={handleRemoveCoupon}
                    className="text-emerald-700 hover:text-rose-600 font-bold text-xs"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Coupon (e.g. CWDIWALI)"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-white text-xs border border-slate-300 rounded-xl uppercase font-bold text-slate-800 placeholder:normal-case placeholder:font-normal focus:outline-pw-primary"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && <p className="text-[10px] text-rose-500 font-semibold">{couponError}</p>}
                </form>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-2 text-xs border-t border-slate-200 pt-4 text-slate-600">
              <div className="flex justify-between">
                <span>Batch MRP Price</span>
                <span className="line-through text-slate-400 font-mono">₹{course.price.toLocaleString('en-IN')}</span>
              </div>

              {course.discountPrice && course.discountPrice < course.price && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>CW Special Scholarship</span>
                  <span className="font-mono">- ₹{(course.price - course.discountPrice).toLocaleString('en-IN')}</span>
                </div>
              )}

              {appliedCoupon && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Coupon ({appliedCoupon.code})</span>
                  <span className="font-mono">- ₹{appliedCoupon.discount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-500">
                <span>GST & Platform Charges (18%)</span>
                <span className="text-emerald-600 font-bold font-mono">FREE (Included)</span>
              </div>

              <div className="border-t border-slate-200 pt-3 flex justify-between items-baseline text-slate-900">
                <span className="font-extrabold text-sm">Total Payable</span>
                <span className="text-2xl font-black text-emerald-600 font-mono">
                  ₹{finalPrice.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

          </div>

          <div className="pt-4 text-[10px] text-slate-400 text-center flex items-center justify-center space-x-1">
            <Lock className="w-3 h-3 text-slate-400" />
            <span>Guaranteed Secure via NPCI & RBI Authorized Gateway</span>
          </div>
        </div>

        {/* ---------------- RIGHT PANEL: PAYMENT MODAL CONTENT ---------------- */}
        <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">

          {paymentState === 'processing' ? (
            /* PROCESSING PAYMENT SPINNER */
            <div className="py-16 flex flex-col items-center justify-center space-y-6 text-center">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-slate-100 border-t-pw-primary rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <ShieldCheck className="w-8 h-8 text-pw-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-slate-900">Connecting to Bank Gateway...</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                  Please do not refresh or close this window. Verifying 3D Secure transaction of{' '}
                  <span className="font-bold text-slate-800">₹{finalPrice.toLocaleString('en-IN')}</span> with your bank...
                </p>
              </div>
              <div className="px-4 py-2 bg-purple-50 text-pw-primary font-mono text-[11px] rounded-full border border-purple-200">
                Txn Ref: {txnId}
              </div>
            </div>
          ) : paymentState === 'success' ? (
            /* SUCCESS CONFIRMATION */
            <div className="py-12 flex flex-col items-center justify-center space-y-5 text-center animate-in zoom-in-95">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center border-4 border-emerald-50">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-2xl font-black text-slate-900">Payment Successful! 🎉</h3>
                <p className="text-xs text-slate-600">
                  You are now enrolled in <span className="font-bold text-slate-800">{course.title}</span>. It is now active in <span className="text-pw-primary font-bold">My Batches</span>!
                </p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs w-full max-w-sm space-y-2 text-left">
                <div className="flex justify-between">
                  <span className="text-slate-500">Transaction ID</span>
                  <span className="font-mono font-bold text-slate-800">{txnId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Amount Paid</span>
                  <span className="font-bold text-emerald-600">₹{finalPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Account</span>
                  <span className="font-semibold text-slate-800">{user?.email}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 w-full max-w-sm pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setPaymentState('idle');
                    navigate('/my-batches');
                  }}
                  className="flex-1 py-2.5 bg-pw-primary hover:bg-pw-primaryDark text-white font-extrabold text-xs rounded-xl shadow transition-colors"
                >
                  Go to My Batches →
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setPaymentState('idle');
                    navigate(`/learn/${course._id}`);
                  }}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors"
                >
                  Start Classroom
                </button>
              </div>

              <p className="text-[11px] text-slate-400 animate-pulse">
                Redirecting automatically to My Batches in 3 seconds...
              </p>
            </div>
          ) : (
            /* PAYMENT METHOD SELECTION FORM */
            <div className="space-y-6">
              
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Select Payment Method</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Complete your batch enrollment instantly with instant video access
                </p>
              </div>

              {/* Payment Tabs */}
              <div className="grid grid-cols-4 gap-2 border-b border-slate-200 pb-3">
                {[
                  { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                  { id: 'card', label: 'Cards', icon: CreditCard },
                  { id: 'netbanking', label: 'NetBanking', icon: Building2 },
                  { id: 'wallet', label: 'Wallets', icon: Zap }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = paymentMethod === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPaymentMethod(tab.id as any)}
                      className={`p-3 rounded-2xl text-xs font-bold flex flex-col items-center justify-center space-y-1.5 transition-all border ${
                        isActive
                          ? 'border-pw-primary bg-purple-50 text-pw-primary shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* TAB 1: UPI PAYMENT */}
              {paymentMethod === 'upi' && (
                <div className="space-y-4 animate-in fade-in">
                  
                  {/* QR Code Option */}
                  <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-5 rounded-2xl flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5 text-amber-400 text-xs font-bold">
                        <QrCode className="w-4 h-4" />
                        <span>Instant UPI QR Payment</span>
                      </div>
                      <h4 className="font-extrabold text-sm">Scan with GPay, PhonePe or Paytm</h4>
                      <p className="text-[11px] text-slate-400">Zero transaction fees • Instant auto-activation</p>
                    </div>
                    {/* Simulated Stylized QR Box */}
                    <div className="w-20 h-20 bg-white p-1.5 rounded-xl flex items-center justify-center shadow-lg">
                      <div className="w-full h-full bg-slate-950 rounded-lg flex flex-col items-center justify-center text-white text-[9px] font-mono leading-none">
                        <QrCode className="w-10 h-10 text-white" />
                        <span className="text-[7px] text-emerald-400 mt-0.5">CW-UPI</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative text-center text-xs text-slate-400 my-2">
                    <span className="bg-white px-3 relative z-10 font-bold">OR ENTER UPI ID</span>
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Enter Virtual Payment Address (VPA)</label>
                    <input
                      type="text"
                      placeholder="e.g. mobile@okhdfcbank or user@paytm"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-pw-primary"
                    />
                  </div>

                  <div className="flex items-center space-x-2 text-[11px] text-slate-500 pt-1">
                    <span className="font-bold text-slate-700">Popular:</span>
                    {['Google Pay', 'PhonePe', 'Paytm', 'BHIM UPI'].map((app) => (
                      <span key={app} className="px-2 py-0.5 bg-slate-100 rounded-md font-medium text-slate-600">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: CREDIT / DEBIT CARDS */}
              {paymentMethod === 'card' && (
                <div className="space-y-3 animate-in fade-in">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Card Number</label>
                    <div className="relative">
                      <CreditCard className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4532 •••• •••• 8899"
                        className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-xl text-xs font-mono font-bold focus:outline-pw-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Expiry Date</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM / YY"
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-mono font-bold focus:outline-pw-primary"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">CVV / CVC</label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="•••"
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-mono font-bold focus:outline-pw-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Cardholder Name</label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="Name on card"
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-pw-primary"
                    />
                  </div>

                  <p className="text-[10px] text-slate-400">
                    Supports Visa, MasterCard, RuPay, Maestro & American Express cards.
                  </p>
                </div>
              )}

              {/* TAB 3: NET BANKING */}
              {paymentMethod === 'netbanking' && (
                <div className="space-y-3 animate-in fade-in">
                  <label className="text-xs font-bold text-slate-700">Select Popular Indian Bank</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Kotak Bank', 'Punjab National Bank'].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setSelectedBank(b)}
                        className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all ${
                          selectedBank === b
                            ? 'border-pw-primary bg-purple-50 text-pw-primary'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: WALLETS */}
              {paymentMethod === 'wallet' && (
                <div className="space-y-3 animate-in fade-in">
                  <label className="text-xs font-bold text-slate-700">Supported Digital Wallets</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Paytm Wallet', 'Amazon Pay', 'PhonePe Wallet', 'MobiKwik', 'Simpl PayLater'].map((w) => (
                      <div
                        key={w}
                        className="p-3 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 flex items-center justify-between hover:border-pw-primary cursor-pointer"
                      >
                        <span>{w}</span>
                        <Zap className="w-4 h-4 text-amber-500" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Checkout Action Button */}
              <div className="pt-4 border-t border-slate-200 space-y-2">
                <button
                  type="button"
                  onClick={handleProcessPayment}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>Pay ₹{finalPrice.toLocaleString('en-IN')} & Enroll in Batch</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center space-x-4 text-[10px] text-slate-400">
                  <span>100% Refundable within 7 days</span>
                  <span>•</span>
                  <span>Direct Faculty Support</span>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
