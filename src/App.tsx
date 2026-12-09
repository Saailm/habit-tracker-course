import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import {HabitsProvider} from './context/HabitsContext';
import Header from './components/Header/Header';
import HomePage from './pages/HomePage/HomePage';
import HabitsPage from './pages/HabitsPage/HabitsPage';
import StatsPage from './pages/StatsPage/StatsPage';
export default function App(){return <HabitsProvider><BrowserRouter><Header/><main><Routes><Route path="/" element={<HomePage/>}/><Route path="/habits" element={<HabitsPage/>}/><Route path="/stats" element={<StatsPage/>}/><Route path="*" element={<Navigate replace to="/"/>}/></Routes></main></BrowserRouter></HabitsProvider>}
