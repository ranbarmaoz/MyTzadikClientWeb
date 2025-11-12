import { MdHome, MdSettings, MdReport } from 'react-icons/md';
import { FaHome, FaCog, FaFileAlt } from 'react-icons/fa';
import { palette } from '../Hooks/themeSignal';

export const menuItems = [
    { name: 'HOME', route: '/', icon: <MdHome style={{color: palette.value.primary.main}}/> },
    { name: 'DASHBOARD', route: '/dashboard', icon: <FaHome style={{background: palette.value.primary.main}}/> },
    { name: 'REPORTS', route: '/reports', icon: <MdReport style={{background: palette.value.primary.main}}/> },
    { name: 'SETTINGS', route: '/settings', icon: <MdSettings style={{background: palette.value.primary.main}}/> },    
];