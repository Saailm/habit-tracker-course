import {createContext,useContext,useReducer,useEffect,useState,useCallback,useRef,type ReactNode} from 'react';
import {habitsReducer} from '../reducers/habitsReducer';
import {habitsApi} from '../services/api';
import type {Habit} from '../types/habits';
interface ContextValue {habits:Habit[];loading:boolean;busy:boolean;error:string;reload:()=>Promise<void>;add:(name:string)=>Promise<boolean>;mark:(id:number)=>Promise<boolean>;remove:(id:number)=>Promise<boolean>;edit:(id:number,name:string)=>Promise<boolean>}
const HabitsContext=createContext<ContextValue|undefined>(undefined);
export function HabitsProvider({children}:{children:ReactNode}){
 const [habits,dispatch]=useReducer(habitsReducer,[]);
 const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const lock=useRef(false);
 const reload=useCallback(async()=>{setLoading(true);setError('');try{dispatch({type:'SET_HABITS',habits:await habitsApi.getHabits()})}catch(e){setError(String(e))}finally{setLoading(false)}},[]);
 useEffect(()=>{void reload()},[reload]);
 async function run(fn:()=>Promise<void>){if(lock.current)return false;lock.current=true;setBusy(true);setError('');try{await fn();return true}catch(e){setError(String(e));return false}finally{lock.current=false;setBusy(false)}}
 const add=(name:string)=>run(async()=>{const clean=name.trim();if(!clean||clean.length>100)throw Error('Введите название до 100 символов');dispatch({type:'ADD_HABIT',habit:await habitsApi.addHabit(clean)})});
 const mark=(id:number)=>run(async()=>{const h=habits.find(x=>x.id===id);if(!h)return;const updated=await habitsApi.updateHabit(id,Math.min(h.progress+10,100));dispatch({type:'UPDATE_HABIT',id,progress:updated.progress})});
 const remove=(id:number)=>run(async()=>{await habitsApi.deleteHabit(id);dispatch({type:'DELETE_HABIT',id})});
 const edit=(id:number,name:string)=>run(async()=>{const clean=name.trim();if(!clean||clean.length>100)throw Error('Недопустимое название');const h=await habitsApi.updateHabitName(id,clean);dispatch({type:'EDIT_HABIT_NAME',id,name:h.name})});
 return <HabitsContext.Provider value={{habits,loading,busy,error,reload,add,mark,remove,edit}}>{children}</HabitsContext.Provider>
}
export function useHabits(){const context=useContext(HabitsContext);if(!context)throw Error('HabitsProvider required');return context}
