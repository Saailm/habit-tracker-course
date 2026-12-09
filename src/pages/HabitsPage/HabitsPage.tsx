import {NavLink} from 'react-router-dom';
import {FiArrowRight} from 'react-icons/fi';
import Swal from 'sweetalert2';
import {useHabits} from '../../context/HabitsContext';
import HabitForm from '../../components/HabitForm/HabitForm';
import HabitList from '../../components/HabitList/HabitList';
import styles from './HabitsPage.module.scss';
export default function HabitsPage(){const {habits,loading,busy,error,reload,add,mark,remove,edit}=useHabits();async function onDelete(id:number){const result=await Swal.fire({title:'Удалить привычку?',text:'Это действие нельзя отменить.',icon:'warning',showCancelButton:true,confirmButtonText:'Удалить',cancelButtonText:'Отмена',confirmButtonColor:'#a83d35',background:'#111d16',color:'#eef8ef'});if(result.isConfirmed)await remove(id)}return <section><div className={styles.heading}><div><p className="eyebrow">01 / Действие</p><h1 className="pageTitle">Ваши привычки</h1><p className="sub">Следите за целями и отмечайте каждый маленький успех.</p></div><NavLink to="/stats" className={styles.link}>Перейти к статистике <FiArrowRight/></NavLink></div>{error&&<div role="alert" className="error">{error}<button onClick={()=>void reload()}>Повторить</button></div>}<HabitForm onAdd={add} disabled={loading||busy}/>{loading?<p role="status">Загрузка привычек…</p>:<HabitList habits={habits} onMark={mark} onDelete={onDelete} onEdit={edit} busy={busy}/>}</section>}
