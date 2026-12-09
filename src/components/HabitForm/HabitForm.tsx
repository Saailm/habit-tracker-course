import {useState,type FormEvent} from 'react';
import {FiPlus} from 'react-icons/fi';
import styles from './HabitForm.module.scss';
export default function HabitForm({onAdd,disabled}:{onAdd:(name:string)=>Promise<boolean>;disabled:boolean}){const [value,setValue]=useState('');async function submit(e:FormEvent){e.preventDefault();if(value.trim()&&await onAdd(value))setValue('')}return <form onSubmit={submit} className={styles.form}><label htmlFor="habit-name">Новая привычка</label><div><input id="habit-name" placeholder="Например, читать каждый день" maxLength={100} value={value} onChange={e=>setValue(e.target.value)} required/><button type="submit" disabled={disabled||!value.trim()}><FiPlus/> Добавить</button></div></form>}
