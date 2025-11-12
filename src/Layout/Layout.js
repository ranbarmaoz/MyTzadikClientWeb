//import SideMenu from './SideMenu';
import Header from './Header';
import { palette } from '../Hooks/themeSignal';
import { Outlet, useNavigate } from 'react-router-dom';
import FloatingHomeButton from '../Components/FloatingHomeButton';
import { useSettings } from '../Hooks/useSettings';
import { MdLogout } from 'react-icons/md';

// const Layout = ({ children }) => {    
const Layout = () => {
    const navigate = useNavigate();
    const settings = useSettings();

    const handleLogout = () => {
        // Remove the access token
        localStorage.removeItem('accessToken');
        // Navigate to login page
        navigate('/login');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: palette.value.background }}>
            <Header />
            <div style={{ flex: 1, padding: '8px', width: '100vw', boxSizing: 'border-box', overflow: 'auto' }}>
               <Outlet />
            </div>
            <div style={{ 
                padding: '8px 16px', 
                borderTop: `1px solid ${palette.value.border}`,
                display: 'flex',
                justifyContent: 'flex-start',
                background: palette.value.background
            }}>
                <button
                    onClick={handleLogout}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: palette.value.error,
                        fontSize: '14px',
                        transition: 'opacity 0.2s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                    title={settings.texts.LOG_OUT || 'Log Out'}
                >
                    <MdLogout size={20} />
                    <span>{settings.texts.LOG_OUT || 'Log Out'}</span>
                </button>
            </div>
            <FloatingHomeButton />
        </div>
    );
};

export default Layout;