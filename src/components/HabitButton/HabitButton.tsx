import {motion} from 'framer-motion';
import type {ReactNode} from 'react';
import styles from './HabitButton.module.scss';
interface Props{text:ReactNode;onClick:()=>void;className?:string;disabled?:boolean;label?:string}
export default function HabitButton({text,onClick,className='',disabled,label}:Props){return <motion.button type="button" className={styles.button+' '+className} onClick={onClick} disabled={disabled} aria-label={label} whileHover={disabled?{}:{scale:1.025}} whileTap={disabled?{}:{scale:.97}}>{text}</motion.button>}
