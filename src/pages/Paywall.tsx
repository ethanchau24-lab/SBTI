import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { PayPalButtons } from '@paypal/react-paypal-js';
import { useQuizStore } from '@/store/useQuizStore';
import { Lock, CreditCard } from 'lucide-react';

export default function Paywall() {
  const [isGenerating, setIsGenerating] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal'>('stripe');
  const [clientSecret, setClientSecret] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const { setPaid } = useQuizStore();

  useEffect(() => {
    // Fetch payment intent from backend
    fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: 499 }),
    })
      .then((res) => res.json())
      .then((data) => setClientSecret(data.clientSecret))
      .catch((err) => console.error("Failed to fetch payment intent:", err));

    const timer = setTimeout(() => {
      setIsGenerating(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleStripePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements || !clientSecret) return;

    setIsProcessing(true);
    setErrorMessage('');

    const cardElement = elements.getElement(CardElement);

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement!,
      },
    });

    setIsProcessing(false);

    if (error) {
      console.error(error);
      setErrorMessage(error.message || 'Payment failed');
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      setPaid(true);
      navigate('/result');
    }
  };

  const handlePayPalSuccess = () => {
    setPaid(true);
    navigate('/result');
  };

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full mb-8"
        />
        <h2 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
          Analyzing your responses...
        </h2>
        <p className="text-slate-400 mt-2">Generating your personalized profile</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center p-6">
      <div className="max-w-md w-full mt-10">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          {/* Blurred Background Hint */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-purple-900/20 to-transparent blur-xl pointer-events-none" />
          
          <div className="text-center mb-8 relative z-10">
            <Lock className="w-12 h-12 text-purple-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-2">Your Report is Ready!</h2>
            <p className="text-slate-400">
              Unlock your full personality analysis, career paths, and relationship compatibility.
            </p>
          </div>

          <div className="bg-slate-800/50 rounded-2xl p-6 mb-8 border border-slate-700">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-medium">Premium Report</span>
              <span className="text-2xl font-bold text-purple-400">$4.99</span>
            </div>
            <ul className="space-y-3 text-slate-300 text-sm">
              <li className="flex items-center">✨ Detailed Personality Traits</li>
              <li className="flex items-center">💼 Ideal Career Matches</li>
              <li className="flex items-center">❤️ Relationship Compatibility</li>
            </ul>
          </div>

          {/* Payment Options */}
          <div className="space-y-4">
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setPaymentMethod('stripe')}
                className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                  paymentMethod === 'stripe'
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                Credit Card
              </button>
              <button
                onClick={() => setPaymentMethod('paypal')}
                className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                  paymentMethod === 'paypal'
                    ? 'bg-[#003087] text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                PayPal
              </button>
            </div>

            {paymentMethod === 'stripe' ? (
              <form onSubmit={handleStripePayment} className="space-y-6">
                <div className="bg-white p-4 rounded-xl">
                  <CardElement options={{
                    style: {
                      base: {
                        fontSize: '16px',
                        color: '#424770',
                        '::placeholder': { color: '#aab7c4' },
                      },
                      invalid: { color: '#9e2146' },
                    },
                  }} />
                </div>
                {errorMessage && (
                  <div className="text-red-400 text-sm text-center bg-red-900/20 py-2 rounded-lg">
                    {errorMessage}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={!stripe || !clientSecret || isProcessing}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-semibold text-lg shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 flex justify-center items-center gap-2"
                >
                  {isProcessing ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    "Pay $4.99 to Unlock"
                  )}
                </button>
              </form>
            ) : (
              <div className="z-0 relative">
                <PayPalButtons
                  createOrder={(data, actions) => {
                    return actions.order.create({
                      intent: "CAPTURE",
                      purchase_units: [
                        {
                          amount: { value: "4.99", currency_code: "USD" },
                        },
                      ],
                    });
                  }}
                  onApprove={async (data, actions) => {
                    if (actions.order) {
                      await actions.order.capture();
                      handlePayPalSuccess();
                    }
                  }}
                  style={{ layout: "vertical", color: "blue", shape: "rect", label: "pay" }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
