import React from 'react';
import { palette } from "../Hooks/themeSignal";// Update the path as needed

const styles = {
    container: {
        background: palette.background,
        minHeight: '100vh',
        padding: '40px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    card: {
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '0 2px 12px rgba(44, 62, 80, 0.08)',
        maxWidth: '700px',
        width: '100%',
        padding: '32px',
        marginTop: '40px',
        textAlign: 'center',
    },
    title: {
        color: palette.primary,
        fontSize: '2.5rem',
        fontWeight: 700,
        marginBottom: '24px',
    },
    subtitle: {
        color: palette.secondary,
        fontSize: '1.25rem',
        fontWeight: 500,
        marginBottom: '16px',
    },
    text: {
        color: palette.text,
        fontSize: '1.1rem',
        lineHeight: 1.7,
        marginBottom: '12px',
    },
    accent: {
        color: palette.accent,
        fontWeight: 600,
    },
};

const AboutUsScreen = () => (
    <div style={styles.container}>
        <div style={styles.card}>
            <div style={styles.title}>קצת עלינו</div>
            <div style={styles.text}>                
אנחנו צוות של מפתחים ומעצבים שהתאהב בשילוב בין טכנולוגיה למסורת. myZadik הוא פרויקט הגמר שלנו בתכנית ללימודי הנדסאי תוכנה, ואנחנו גאים להציג לכם את המדריך הדיגיטלי הכי מתקדם לציונים בארץ.
            </div>
            <div style={styles.subtitle}>החזון שלנו</div>
                <div style={styles.text}>
                   להנגיש את עולם הציונים לכל משתמש, ולספק כלים מתקדמים למציאת הציון המתאים, תכנון מסלולים ואיסוף מידע מקיף ומדויק. אנחנו מאמינים שטכנולוגיה יכולה לחזק את הקשר שלנו למסורת ולעזור לכל אחד למצוא את הציון שמתאים לו בדיוק.
            </div>
            {/* <div style={styles.text}>
                <span style={styles.accent}>יושרה</span>, <span style={styles.accent}>קהילה</span>, and <span style={styles.accent}>השראה</span> are at the heart of everything we do.
            </div>
            <div style={styles.text}>
                Thank you for being part of our journey!
            </div>*/}
        </div> 
    </div>
);

export default AboutUsScreen;
