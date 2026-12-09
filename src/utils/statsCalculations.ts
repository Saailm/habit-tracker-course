import type {Habit} from '../types/habits';
export interface Stats{totalProgress:number;completedToday:number;bestHabit:Habit|null;totalHabits:number;streak:number}
export const calculateTotalProgress=(habits:Habit[])=>habits.length?Math.round(habits.reduce((sum,h)=>sum+h.progress,0)/habits.length):0;
export const calculateCompletedToday=(habits:Habit[])=>habits.filter(h=>h.progress>=100).length;
export const findBestHabit=(habits:Habit[])=>habits.length?habits.reduce((best,h)=>h.progress>best.progress?h:best):null;
export const calculateStreak=(habits:Habit[])=>habits.length?Math.floor(calculateCompletedToday(habits)/habits.length*10):0;
export const calculateAllStats=(habits:Habit[]):Stats=>({totalProgress:calculateTotalProgress(habits),completedToday:calculateCompletedToday(habits),bestHabit:findBestHabit(habits),totalHabits:habits.length,streak:calculateStreak(habits)});
