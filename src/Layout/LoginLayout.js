import { Outlet } from 'react-router-dom';
import { palette } from '../Hooks/themeSignal';

const LoginLayout = () => {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            background: palette.value.background,
            padding: '24px 8px',
            width: '100vw',
            boxSizing: 'border-box',
        }}>
            <div style={{ width: '100%', maxWidth: '400px' }}>
                <Outlet />
            </div>
        </div>
    );
};

export default LoginLayout;
