import { palette } from '../Hooks/themeSignal';

const Card = ({ title, subtitle, style, children }) => {    

    const styles = {
        card: {
            border: palette.value.border,
            borderRadius: palette.value.borderRadius || '8px',
            background: palette.value.surface,
            color: palette.value.text,
            padding: "8px",
            margin: "8px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
        },
        title: {
            color: palette.value.primary.main,
            fontSize: "18px",
            fontWeight: "bold",
            marginBottom: "8px",
        },
        subtitle: {
            color: palette.value.textSecondary,
            fontSize: "14px",
            marginBottom: "12px",
        },
        content: {
            fontSize: "14px",
        },
    };

    return (
        <div style={{ ...styles.card, ...style }}>
            {title && <div style={styles.title}>{title}</div>}
            {subtitle && <div style={styles.subtitle}>{subtitle}</div>}
             <div style={styles.content}>{children}</div>
        </div>
        // <div style={{ ...styles.card, ...style }}>{children}</div>
    );
};

export default Card;
