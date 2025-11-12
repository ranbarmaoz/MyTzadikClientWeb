import { useNavigate, useLocation } from 'react-router-dom';
import { useSettings } from '../Hooks/useSettings';
import { menuItems } from '../Config/Menu';
import Logo from '../Components/Logo';
import Card from '../Components/Card';
import Button from '../Components/Button';
import { palette } from '../Hooks/themeSignal';

const SideMenu = () => {
    const navigate = useNavigate();
    const location = useLocation();    
    const { texts } = useSettings();

    const styles = {
        button: {
            width: '100%',
            margin: '8px 0',
        },        
        card: {
            minWidth: '200px',
            minHeight: '70vh',
            marginTop: '0px',
            gap: '12px',            
        },
    }

    return (
        <Card style={styles.card}>
            <div>
                {menuItems.map(item => {
                    const isSelected = location.pathname === item.route;
                    return (
                        <Button
                            key={item.route}
                            onClick={() => navigate(item.route)}
                            style={{
                                ...styles.button,
                                ...(isSelected ? {background: palette.value.primary.main} : {}),
                            }}>
                            {item.icon && (
                                <span style={{ display: 'flex', alignItems: 'center' }}>
                                    {item.icon}
                                </span>
                            )}
                            <span>{texts[item.name]}</span>
                        </Button>
                    );
                })}
            </div>
            <div style={{ marginTop: 'auto', textAlign: 'center' }}>
                <Logo type={"full"} />
            </div>
        </Card>
    );
};

export default SideMenu;