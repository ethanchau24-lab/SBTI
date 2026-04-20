import { create } from 'zustand';

interface QuizState {
  answers: Record<number, string>;
  setAnswer: (questionId: number, answerId: string) => void;
  isPaid: boolean;
  setPaid: (paid: boolean) => void;
  resultId: string | null;
  setResultId: (id: string) => void;
  reset: () => void;
}

export const useQuizStore = create<QuizState>((set) => ({
  answers: {},
  setAnswer: (questionId, answerId) =>
    set((state) => ({
      answers: { ...state.answers, [questionId]: answerId },
    })),
  isPaid: false,
  setPaid: (paid) => set({ isPaid: paid }),
  resultId: null,
  setResultId: (id) => set({ resultId: id }),
  reset: () => set({ answers: {}, isPaid: false, resultId: null }),
}));
