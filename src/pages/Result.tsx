import { motion } from 'framer-motion';
import { useQuizStore } from '@/store/useQuizStore';
import { Navigate } from 'react-router-dom';
import { Share2, Twitter, Facebook, Download } from 'lucide-react';
import { personalities } from '@/data/personalities';

export default function Result() {
  const { isPaid, resultId } = useQuizStore();

  // Redirect to home if they haven't paid or answered
  if (!isPaid || !resultId) {
    return <Navigate to="/" />;
  }

  const personality = personalities.find(p => p.id === resultId) || personalities[0];

  const handleShareFacebook = () => {
    const url = encodeURIComponent(window.location.origin);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  };

  const handleShareTwitter = () => {
    const text = encodeURIComponent(`I just took the SBTI personality test and I'm "${personality.name}"! Find out your absurd soul online. 🌟`);
    const url = encodeURIComponent(window.location.origin);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center p-6 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[10%] right-[-10%] w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-40"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-40"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl w-full mt-10 z-10 space-y-8"
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
            {personality.name}
          </h1>
          <p className="text-xl text-slate-300 font-mono tracking-widest">TYPE: {personality.id}</p>
          <p className="mt-4 text-2xl font-medium text-slate-200 italic">"{personality.tagline}"</p>
        </div>

        {/* Result Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 to-blue-900/10 pointer-events-none group-hover:from-purple-900/20 group-hover:to-blue-900/20 transition-all duration-500" />
          
          <div className="relative z-10 grid md:grid-cols-1 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-purple-400">Your Deep Dive</h3>
              <p className="text-slate-300 text-lg leading-relaxed">
                {personality.description}
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-800 relative z-10 flex flex-col md:flex-row gap-8 justify-center">
            <div className="flex-1 text-center">
              <h3 className="text-xl font-bold mb-3 text-emerald-400">Ideal Match</h3>
              <div className="inline-block px-4 py-2 bg-emerald-900/30 border border-emerald-800 rounded-lg text-emerald-300 font-mono text-lg">
                {personality.idealMatch}
              </div>
            </div>
            <div className="flex-1 text-center">
              <h3 className="text-xl font-bold mb-3 text-rose-400">Nemesis</h3>
              <div className="inline-block px-4 py-2 bg-rose-900/30 border border-rose-800 rounded-lg text-rose-300 font-mono text-lg">
                {personality.nemesis}
              </div>
            </div>
          </div>
        </div>

        {/* Share Section */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <Share2 className="w-6 h-6 text-slate-400" />
            <span className="text-lg font-medium text-slate-200">Share your true self</span>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button
              onClick={handleShareTwitter}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-black hover:bg-slate-800 border border-slate-700 rounded-xl font-semibold transition-colors"
            >
              <Twitter className="w-5 h-5" />
              <span>X (Twitter)</span>
            </button>
            <button
              onClick={handleShareFacebook}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-[#1877F2] hover:bg-[#1864D9] rounded-xl font-semibold transition-colors"
            >
              <Facebook className="w-5 h-5" />
              <span>Facebook</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
