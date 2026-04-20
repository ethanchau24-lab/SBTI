import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuizStore } from '@/store/useQuizStore';
import { questions } from '@/data/questions';
import { calculatePersonality } from '@/utils/scoring';

export default function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const { answers, setAnswer, setResultId } = useQuizStore();
  const navigate = useNavigate();

  const handleOptionClick = (optionId: string) => {
    setAnswer(questions[currentQuestionIndex].id, optionId);
    
    // Create the updated answers to compute the result if it's the last question
    const updatedAnswers = { ...answers, [questions[currentQuestionIndex].id]: optionId };

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        // Calculate result and save it
        const finalPersonality = calculatePersonality(updatedAnswers);
        setResultId(finalPersonality.id);
        navigate('/paywall');
      }
    }, 400); // slight delay for animation
  };

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col p-6 items-center">
      <div className="w-full max-w-2xl mt-10">
        {/* Progress Bar */}
        <div className="w-full bg-slate-800 rounded-full h-2 mb-10 overflow-hidden">
          <motion.div 
            className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        
        <div className="text-center text-slate-400 mb-4 text-sm font-semibold tracking-wider">
          QUESTION {currentQuestionIndex + 1} OF {questions.length}
        </div>

        {/* Question Card */}
        <div className="relative h-96 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex flex-col items-center"
            >
              <h2 className="text-2xl md:text-3xl font-medium mb-10 text-center leading-snug">
                {currentQuestion.text}
              </h2>

              <div className="w-full space-y-4">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleOptionClick(option.id)}
                    className="w-full py-4 px-6 bg-slate-800/50 hover:bg-slate-700/80 border border-slate-700 rounded-2xl text-lg font-medium transition-colors text-left focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
