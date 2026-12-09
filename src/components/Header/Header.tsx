import {NavLink} from 'react-router-dom';
import {motion} from 'framer-motion';
import styles from './Header.module.scss';
export default function Header(){return <motion.header className={styles.header} initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}}><NavLink to="/" className={styles.brand}><img src="/images/logo.svg" alt=""/><span>HABIT<span className={styles.accent}> TRACKER</span></span></NavLink><nav aria-label="Главное меню">{[['/','Главная'],['/habits','Привычки'],['/stats','Статистика']].map(([to,name])=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>isActive?styles.active:styles.navLink}>{name}</NavLink>)}</nav></motion.header>}
