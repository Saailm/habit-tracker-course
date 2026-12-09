import type {Habit,HabitAction} from '../types/habits';
export function habitsReducer(state:Habit[],action:HabitAction):Habit[]{
 switch(action.type){
 case 'SET_HABITS':return action.habits;
 case 'ADD_HABIT':return [...state,action.habit];
 case 'UPDATE_HABIT':return state.map(h=>h.id===action.id?{...h,progress:Math.max(0,Math.min(100,action.progress))}:h);
 case 'DELETE_HABIT':return state.filter(h=>h.id!==action.id);
 case 'EDIT_HABIT_NAME':return state.map(h=>h.id===action.id?{...h,name:action.name}:h);
 }
}
