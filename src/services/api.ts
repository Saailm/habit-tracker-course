import type {Habit} from '../types/habits';
export type {Habit} from '../types/habits';
const API_URL=import.meta.env.VITE_API_URL || 'http://127.0.0.1:3001';
async function request<T>(path:string,method='GET',data?:unknown):Promise<T>{
 const response=await fetch(API_URL+path,{method,headers:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data)});
 if(!response.ok)throw new Error('Ошибка сервера: '+response.status);
 return (method==='DELETE'?undefined:await response.json()) as T;
}
export const habitsApi={
 getHabits:()=>request<Habit[]>('/habits'),
 addHabit:(name:string)=>request<Habit>('/habits','POST',{name,progress:0}),
 updateHabit:(id:number,progress:number)=>request<Habit>('/habits/'+id,'PATCH',{progress}),
 updateHabitName:(id:number,name:string)=>request<Habit>('/habits/'+id,'PATCH',{name}),
 deleteHabit:(id:number)=>request<void>('/habits/'+id,'DELETE')
};

