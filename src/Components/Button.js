import { useSettings } from "../Hooks/useSettings";
import { palette } from '../Hooks/themeSignal';

const Button = ({ onClick, style, type, children, variant = 'primary', disabled = false }) => {
    const { texts } = useSettings();

    // Define button variants using palette colors
    const getVariantStyles = () => {
        switch (variant) {
            case 'primary':
                return {
                    background: palette.value.primary.main,
                    color: palette.value.primary.contrastText,
                    border: 'none',
                    '&:hover': {
                        background: palette.value.primary.dark,
                    }
                };
            case 'secondary':
                return {
                    background: palette.value.secondary.main,
                    color: palette.value.secondary.contrastText,
                    border: 'none',
                };
            case 'outlined':
                return {
                    background: 'transparent',
                    color: palette.value.primary.main,
                    border: `1px solid ${palette.value.primary.main}`,
                };
            case 'outlined-error':
                return {
                    background: 'transparent',
                    color: palette.value.error,
                    border: `1px solid ${palette.value.error}`,
                };
            case 'text':
                return {
                    background: 'transparent',
                    color: palette.value.primary.main,
                    border: 'none',
                    boxShadow: 'none',
                };
            case 'default':
            default:
                return {
                    background: palette.value.surface,
                    color: palette.value.text,
                    border: `1px solid ${palette.value.border}`,
                };
        }
    };

    const variantStyles = getVariantStyles();

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            style={{
                padding: '10px 16px',
                borderRadius: palette.value.borderRadius || '6px',
                cursor: disabled ? 'not-allowed' : 'pointer',
                boxShadow: variant === 'text' ? 'none' : '0 1px 3px rgba(0,0,0,0.12)',
                fontSize: '14px',
                fontWeight: '500',
                textAlign: 'center',
                display: 'flex',
                alignItems: 'center',
                flexDirection: texts.direction === 'rtl' ? 'row-reverse' : 'row',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s ease-in-out',
                opacity: disabled ? 0.6 : 1,
                ...variantStyles,
                ...style,
            }}
            dir={texts.direction}
            onMouseEnter={(e) => {
                if (!disabled && variant === 'primary') {
                    e.currentTarget.style.background = palette.value.primary.dark;
                }
                if (!disabled && variant === 'secondary') {
                    e.currentTarget.style.background = palette.value.secondary.dark;
                }
                if (!disabled && (variant === 'outlined' || variant === 'default')) {
                    e.currentTarget.style.background = palette.value.surface;
                }
            }}
            onMouseLeave={(e) => {
                if (!disabled) {
                    e.currentTarget.style.background = variantStyles.background;
                }
            }}
        >
            {children}
        </button>
    );
};

export default Button;