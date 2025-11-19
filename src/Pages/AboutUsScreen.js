import React, { useState } from 'react';
import { FaStar, FaCode, FaUser } from 'react-icons/fa';
import './AboutUsScreen.css';

const animationStyle = `
@keyframes fadeInDown {
    from {
        opacity: 0;
        transform: translateY(-20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes slideInLeft {
    from {
        opacity: 0;
        transform: translateX(-50px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(50px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes float {
    0%, 100% {
        transform: translateY(0px);
    }
    50% {
        transform: translateY(-10px);
    }
}

@keyframes glow {
    0%, 100% {
        box-shadow: 0 8px 24px rgba(102, 126, 234, 0.2);
    }
    50% {
        box-shadow: 0 12px 32px rgba(102, 126, 234, 0.35);
    }
}
`;

const styles = {
    container: {
        background: '#f8f9fa',
        minHeight: '100vh',
        padding: '0',
        display: 'flex',
        flexDirection: 'column',
    },
    hero: {
        background: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',
        color: '#fff',
        padding: '40px 20px',
        textAlign: 'center',
        width: '100%',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    },
    heroTitle: {
        fontSize: 'clamp(2.2rem, 6vw, 3rem)',
        fontWeight: 900,
        marginBottom: '12px',
        animation: 'fadeInDown 0.8s ease',
        letterSpacing: '-1px',
    },
    heroSubtitle: {
        fontSize: 'clamp(0.95rem, 2vw, 1.15rem)',
        fontWeight: 300,
        opacity: 0.95,
        animation: 'fadeInUp 0.8s ease 0.2s both',
        maxWidth: '600px',
        margin: '0 auto',
    },
    contentWrapper: {
        padding: '40px 20px',
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto',
    },
    section: {
        marginBottom: '50px',
    },
    sectionIntro: {
        textAlign: 'center',
        marginBottom: '50px',
    },
    sectionTitle: {
        fontSize: 'clamp(1.8rem, 4vw, 2.3rem)',
        fontWeight: 800,
        color: '#1a1a1a',
        marginBottom: '12px',
        letterSpacing: '-0.5px',
    },
    sectionDescription: {
        fontSize: '1rem',
        color: '#666',
        maxWidth: '700px',
        margin: '0 auto',
        lineHeight: 1.7,
    },
    profilesContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: '30px',
        marginTop: '30px',
    },
    profileWrapper: {
        background: '#fff',
        borderRadius: '24px',
        padding: '30px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '50px',
        alignItems: 'center',
        transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden',
        position: 'relative',
    },
    profileWrapperHover: {
        boxShadow: '0 25px 60px rgba(102, 126, 234, 0.2)',
        transform: 'translateY(-6px)',
    },
    profileWrapperSecond: {
        direction: 'rtl',
    },
    profileImageContainer: {
        position: 'relative',
        borderRadius: '20px',
        overflow: 'hidden',
        animation: 'slideInLeft 0.8s ease 0.3s both',
    },
    profileImageContainerSecond: {
        animation: 'slideInRight 0.8s ease 0.3s both',
    },
    profileImageFrame: {
        position: 'relative',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(52, 152, 219, 0.2)',
        border: '6px solid #fff',
        background: 'linear-gradient(135deg, #3498db 0%, #2c3e50 100%)',
        padding: '4px',
        minHeight: '300px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    profileImage: {
        width: '100%',
        height: 'auto',
        minHeight: '300px',
        display: 'block',
        borderRadius: '20px',
        objectFit: 'cover',
        transition: 'transform 0.5s ease',
    },
    profileImagePlaceholder: {
        width: '100%',
        height: '300px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #3498db 0%, #2c3e50 100%)',
        borderRadius: '16px',
        fontSize: '80px',
        color: '#fff',
        opacity: 0.9,
    },
    profileContent: {
        flex: 1,
        animation: 'slideInRight 0.8s ease 0.4s both',
        direction: 'rtl',
        textAlign: 'right',
    },
    profileContentSecond: {
        animation: 'slideInLeft 0.8s ease 0.4s both',
    },
    profileName: {
        fontSize: 'clamp(1.8rem, 4vw, 2.2rem)',
        fontWeight: 900,
        color: '#2c3e50',
        marginBottom: '8px',
        letterSpacing: '-0.5px',
    },
    profileRole: {
        fontSize: '1.1rem',
        fontWeight: 700,
        color: '#3498db',
        marginBottom: '20px',
        letterSpacing: '0.5px',
    },
    profileDescription: {
        fontSize: '1rem',
        color: '#555',
        lineHeight: 2,
        marginBottom: '24px',
    },
    visionSection: {
        background: 'linear-gradient(135deg, #ecf0f1 0%, #bdc3c7 100%)',
        borderRadius: '20px',
        padding: '60px 50px',
        textAlign: 'center',
        direction: 'rtl',
        border: '1px solid #d5d8dc',
        boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
    },
    visionTitle: {
        fontSize: '2.2rem',
        fontWeight: 900,
        color: '#2c3e50',
        marginBottom: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
    },
    visionText: {
        fontSize: '1.1rem',
        color: '#555',
        lineHeight: 2,
        maxWidth: '850px',
        margin: '0 auto',
    },
    valuesGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '40px',
        marginTop: '50px',
    },
    valueCard: {
        background: '#fff',
        borderRadius: '16px',
        padding: '40px 30px',
        textAlign: 'center',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
        transition: 'all 0.3s ease',
        borderTop: '4px solid #3498db',
        cursor: 'pointer',
        position: 'relative',
    },
    valueCardHover: {
        transform: 'translateY(-12px)',
        boxShadow: '0 20px 50px rgba(102, 126, 234, 0.18)',
    },
    valueIcon: {
        fontSize: '3.2rem',
        marginBottom: '20px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '70px',
        height: '70px',
        borderRadius: '16px',
        background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
        color: '#fff',
        animation: 'float 3s ease-in-out infinite',
    },
    valueTitle: {
        fontSize: '1.3rem',
        fontWeight: 800,
        color: '#1a1a1a',
        marginBottom: '12px',
    },
    valueText: {
        fontSize: '0.95rem',
        color: '#666',
        lineHeight: 1.8,
    },
    ctaSection: {
        background: 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)',
        borderRadius: '20px',
        padding: '60px 40px',
        textAlign: 'center',
        color: '#fff',
        marginTop: '80px',
        boxShadow: '0 10px 30px rgba(44, 62, 80, 0.2)',
        position: 'relative',
        overflow: 'hidden',
    },
    ctaTitle: {
        fontSize: '2.2rem',
        fontWeight: 900,
        marginBottom: '16px',
        letterSpacing: '-0.5px',
    },
    ctaText: {
        fontSize: '1.15rem',
        opacity: 0.95,
        marginBottom: '32px',
        maxWidth: '600px',
        margin: '0 auto 32px',
        lineHeight: 1.8,
    },
    ctaButton: {
        display: 'inline-block',
        background: '#25D366',
        color: '#fff',
        padding: '18px 50px',
        borderRadius: '12px',
        fontSize: '1.1rem',
        fontWeight: 700,
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: '0 8px 20px rgba(37, 211, 102, 0.3)',
        letterSpacing: '0.3px',
    },
    ctaButtonHover: {
        transform: 'translateY(-4px)',
        boxShadow: '0 15px 40px rgba(0, 0, 0, 0.3)',
    },
    techBadgesContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '14px',
        justifyContent: 'center',
        marginTop: '30px',
    },
    techBadge: {
        display: 'inline-block',
        padding: '12px 24px',
        borderRadius: '28px',
        fontSize: '0.95rem',
        fontWeight: 700,
        border: '2px solid',
        transition: 'all 0.3s ease',
        cursor: 'default',
        textTransform: 'uppercase',
        letterSpacing: '0.3px',
    },
    projectSection: {
        background: '#fff',
        borderRadius: '24px',
        padding: '60px 50px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
        marginTop: '40px',
        direction: 'rtl',
        textAlign: 'right',
    },
    projectTitle: {
        fontSize: '2rem',
        fontWeight: 900,
        color: '#1a1a1a',
        marginBottom: '24px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
    },
    projectDescription: {
        fontSize: '1.05rem',
        color: '#555',
        lineHeight: 1.9,
        marginBottom: '30px',
    },
    techCategory: {
        marginBottom: '40px',
    },
    techCategoryTitle: {
        fontSize: '1.4rem',
        fontWeight: 800,
        color: '#667eea',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    teamCard: {
        background: '#fff',
        borderRadius: '16px',
        padding: '30px',
        textAlign: 'center',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
    },
    teamAvatar: {
        width: '120px',
        height: '120px',
        borderRadius: '50%',
        objectFit: 'cover',
        margin: '0 auto',
        border: '4px solid rgba(118,75,162,0.12)',
        backgroundColor: '#fff'
    },
};

const AboutUsScreen = () => {
    const [hoveredProfile, setHoveredProfile] = useState(null);
    const [hoveredButton, setHoveredButton] = useState(false);
    const [imageHovered, setImageHovered] = useState(null);
    const [imageErrors, setImageErrors] = useState({});
    const [hoveredTeam, setHoveredTeam] = useState(null);

    const handleImageError = (index) => {
        setImageErrors(prev => ({...prev, [index]: true}));
    };


    const teamMembers = [
        {
            name: 'יוסף מורי',
            title: 'Back-End & Full-Stack Developer',
            description: 'יוסף מורי (35), תושב צפת, נשוי ואב לחמישה, התחיל את דרכו כחסיד ברסלב בביתר עילית. לאחר שעבר לצפון, שילב בין לימודי תורה לבין לימודי הנדסת תוכנה – ולא הפסיק לכתוב שורות קוד מאז. כיום הוא מפתח פול-סטאק בחברת MView, שם הוא עובד על אלגוריתמיקה, DevOps וניהול נתונים. האפליקציה הזו היא חיבור טבעי בין שלושת העולמות שהוא הכי אוהב: קוד, דאטה ויהדות.',
            imageUrl: '/images/yosef.jpg',
            initials: 'יוסף',
            isSecond: false,
        },
        {
            name: 'רן בר מעוז',
            title: 'Front-End Developer & UI/UX Designer',
            description: 'רן בר מעוז (43), נשוי ואב לשלושה (פלוס שני חתולים ושלושה כלבים), עבר מסלול חיים לא שגרתי: עיתונאי עד גיל 30, ואז סיבוב חד לעולם ההיי-טק. התחיל כמפתח פרונט, המשיך לניהול מוצר, ולבסוף גילה שהתשוקה האמיתית שלו היא להדרכה וחינוך טכנולוגי. כיום רן מנהל ההדרכה הארצי בתכנית גשרים של המרכז לחינוך סייבר הפועלת בשיתוף 8200 בלמעלה מ־45 רשויות ומגיעה ליותר מ־20,000 תלמידים. בפרויקט הזה הוא הביא לידי ביטוי את אהבתו לעיצוב חוויית משתמש, וחיבור בין קוד לאנשים.',
            imageUrl: '/images/ran.jpg',
            initials: 'רן',
            isSecond: true,
        }
    ];

    const team = [
        {
            id: 1,
            name: 'יוסף מורי',
            role: 'מפתח ראשי',
            description: 'מתכנת כאוטי שאוהב להפוך רעיונות לקוד שעובד ממש',
            imagePath: '/assets/images/yosef.jpg' // הנח תמונה ב-public/assets/images/yosef.jpg
        },
        {
            id: 2,
            name: 'רן בר מעוז',
            role: 'מעצב UI/UX',
            description: 'מעצב שמאמין שכל פיקסל משנה וכל צבע חשוב',
            imagePath: '/assets/images/ran.jpg' // הנח תמונה ב-public/assets/images/ran.jpg
        }
    ];

    return (
        <>
            <style>{animationStyle}</style>
            <div style={styles.container}>
                {/* Hero */}
                <div style={styles.hero}>
                    <h1 style={styles.heroTitle}>myZadik</h1>
                    <p style={styles.heroSubtitle}>
                        הכירו את צוות המפתחים והמעצבים מאחורי myZadik
                    </p>
                </div>

                <div style={styles.contentWrapper}>
                    {/* About Section */}
                    <div style={styles.section}>
                        <div style={styles.visionSection}>
                            <h2 style={styles.visionTitle}>
                                <FaStar style={{fontSize: '1.8rem'}} />
                                קצת עלינו
                            </h2>
                            <p style={styles.visionText}>
                                אנחנו צמד מפתחים ומעצבים שהתאהב בשילוב בין טכנולוגיה למסורת. myZadik הוא פרוייקט הגמר שלנו בתכנית ללימודי הנדסאי תוכנה, ואנחנו גאים להציג לכם את המדריך הדיגיטלי הכי מתקדם לציונים בארץ.
                            </p>
                        </div>
                    </div>

                    {/* Mission Section */}
                    <div style={styles.section}>
                        <div style={styles.sectionIntro}>
                            <h2 style={styles.sectionTitle}>המשימה שלנו</h2>
                        </div>
                        <div style={styles.projectSection}>
                            <p style={styles.projectDescription}>
                                להנגיש את עולם הציונים לכל משתמש, ולספק כלים מתקדמים למציאת הציון המתאים, תכנון מסלולים ואיסוף מידע מקיף ומדויק. אנחנו מאמינים שטכנולוגיה יכולה לחזק את הקשר שלנו למסורת ולעזור לכל אחד למצוא את הציון שמתאים לו בדיוק.
                            </p>
                        </div>
                    </div>

                    {/* Team Profiles */}
                    <div style={styles.section}>
                        <div style={styles.sectionIntro}>
                            <h2 style={styles.sectionTitle}>הכירו אותנו</h2>
                            <p style={styles.sectionDescription}>
                                שני מפתחים תשוקתיים עם חזון משותף ויכולת טכנית גבוהה
                            </p>
                        </div>

                        <div style={styles.profilesContainer}>
                            {teamMembers.map((member, index) => (
                                <div
                                    key={index}
                                    style={{
                                        ...styles.profileWrapper,
                                        ...(member.isSecond ? styles.profileWrapperSecond : {}),
                                        ...(hoveredProfile === index ? styles.profileWrapperHover : {}),
                                    }}
                                    onMouseEnter={() => setHoveredProfile(index)}
                                    onMouseLeave={() => setHoveredProfile(null)}
                                >
                                    <div style={{
                                        ...styles.profileImageContainer,
                                        ...(member.isSecond ? styles.profileImageContainerSecond : {}),
                                        order: member.isSecond ? 2 : 1,
                                    }}>
                                        <div style={styles.profileImageFrame}>
                                            {!imageErrors[index] ? (
                                                <img 
                                                    src={member.imageUrl} 
                                                    alt={member.name} 
                                                    style={{
                                                        ...styles.profileImage,
                                                        transform: imageHovered === index ? 'scale(1.05)' : 'scale(1)',
                                                    }}
                                                    onMouseEnter={() => setImageHovered(index)}
                                                    onMouseLeave={() => setImageHovered(null)}
                                                    onError={() => handleImageError(index)}
                                                />
                                            ) : (
                                                <div style={styles.profileImagePlaceholder}>
                                                    <FaUser />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div style={{
                                        ...styles.profileContent,
                                        ...(member.isSecond ? styles.profileContentSecond : {}),
                                        order: member.isSecond ? 1 : 2,
                                    }}>
                                        <h3 style={styles.profileName}>{member.name}</h3>
                                        <p style={styles.profileRole}>{member.title}</p>
                                        <p style={styles.profileDescription}>{member.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Project Details */}
                    <div style={styles.section}>
                        <div style={styles.sectionIntro}>
                            <h2 style={styles.sectionTitle}>פרוייקט הגמר שלנו</h2>
                            <p style={styles.sectionDescription}>
                                הכירו את הטכנולוגיות המתקדמות שבנו את myZadik
                            </p>
                        </div>

                        <div style={styles.projectSection}>
                            <h3 style={styles.projectTitle}>
                                <FaCode style={{fontSize: '1.8rem', color: '#2c3e50'}} />
                                myZadik - אפליקציית גילוי ציונים חכמה
                            </h3>

                            <p style={styles.projectDescription}>
                                myZadik היא אפליקציית ווב מודרנית המשלבת טכנולוגיות עדכניות לספק חווית משתמש מעולה.
                                האפליקציה מאפשרת למשתמשים לגלות ציוני צדיקים בארץ ישראל בצורה אינטראקטיבית ופשוטה,
                                עם מפה אינטראקטיבית, חיפוש מתקדם, ותכנון מסלולים.
                            </p>

                            <div style={{
                                background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                                borderRadius: '16px',
                                padding: '40px',
                                marginTop: '30px',
                                border: '1px solid #e1e8ed'
                            }}>
                                <h4 style={{
                                    fontSize: '1.4rem',
                                    fontWeight: 700,
                                    color: '#2c3e50',
                                    marginBottom: '24px',
                                    textAlign: 'center'
                                }}>
                                    טכנולוגיות עיקריות
                                </h4>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                    gap: '20px'
                                }}>
                                    <div style={{
                                        background: '#fff',
                                        padding: '20px',
                                        borderRadius: '12px',
                                        textAlign: 'center',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                                        transition: 'transform 0.3s ease'
                                    }}>
                                        <div style={{
                                            fontSize: '2.5rem',
                                            marginBottom: '12px'
                                        }}>⚛️</div>
                                        <h5 style={{
                                            fontSize: '1.1rem',
                                            fontWeight: 700,
                                            color: '#61dafb',
                                            marginBottom: '8px'
                                        }}>React</h5>
                                        <p style={{
                                            fontSize: '0.85rem',
                                            color: '#666',
                                            margin: 0,
                                            lineHeight: 1.6
                                        }}>ספריית JavaScript מודרנית לבניית ממשק משתמש אינטראקטיבי. שימוש ב-Hooks, State Management ו-Component-Based Architecture</p>
                                    </div>

                                    <div style={{
                                        background: '#fff',
                                        padding: '20px',
                                        borderRadius: '12px',
                                        textAlign: 'center',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                                        transition: 'transform 0.3s ease'
                                    }}>
                                        <div style={{
                                            fontSize: '2.5rem',
                                            marginBottom: '12px'
                                        }}>🗺️</div>
                                        <h5 style={{
                                            fontSize: '1.1rem',
                                            fontWeight: 700,
                                            color: '#34a853',
                                            marginBottom: '8px'
                                        }}>Google Maps API</h5>
                                        <p style={{
                                            fontSize: '0.85rem',
                                            color: '#666',
                                            margin: 0,
                                            lineHeight: 1.6
                                        }}>שילוב מפות אינטראקטיביות עם סימונים מותאמים, ניווט GPS, וחישוב מסלולים אוטומטי באמצעות Directions API</p>
                                    </div>

                                    <div style={{
                                        background: '#fff',
                                        padding: '20px',
                                        borderRadius: '12px',
                                        textAlign: 'center',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                                        transition: 'transform 0.3s ease'
                                    }}>
                                        <div style={{
                                            fontSize: '2.5rem',
                                            marginBottom: '12px'
                                        }}>🚀</div>
                                        <h5 style={{
                                            fontSize: '1.1rem',
                                            fontWeight: 700,
                                            color: '#339933',
                                            marginBottom: '8px'
                                        }}>Node.js + Express</h5>
                                        <p style={{
                                            fontSize: '0.85rem',
                                            color: '#666',
                                            margin: 0,
                                            lineHeight: 1.6
                                        }}>שרת Backend מהיר ויעיל עם Express.js, תמיכה ב-RESTful API, ניהול בקשות HTTP ואינטגרציה עם מסד נתונים</p>
                                    </div>

                                    <div style={{
                                        background: '#fff',
                                        padding: '20px',
                                        borderRadius: '12px',
                                        textAlign: 'center',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                                        transition: 'transform 0.3s ease'
                                    }}>
                                        <div style={{
                                            fontSize: '2.5rem',
                                            marginBottom: '12px'
                                        }}>📱</div>
                                        <h5 style={{
                                            fontSize: '1.1rem',
                                            fontWeight: 700,
                                            color: '#667eea',
                                            marginBottom: '8px'
                                        }}>Responsive Design</h5>
                                        <p style={{
                                            fontSize: '0.85rem',
                                            color: '#666',
                                            margin: 0,
                                            lineHeight: 1.6
                                        }}>עיצוב מותאם לכל המכשירים - מובייל, טאבלט ומחשב. שימוש ב-CSS Flexbox, Grid ו-Media Queries</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CTA */}
                    <div style={styles.ctaSection}>
                        <h2 style={styles.ctaTitle}>נשמח לשמוע ממך</h2>
                        <p style={styles.ctaText}>
                            יש לך שאלות, הצעות או רעיונות? אנחנו כאן כדי לעזור.
                        </p>
                        <button
                            style={{
                                ...styles.ctaButton,
                                ...(hoveredButton ? styles.ctaButtonHover : {})
                            }}
                            onMouseEnter={() => setHoveredButton(true)}
                            onMouseLeave={() => setHoveredButton(false)}
                            onClick={() => {
                                const phoneNumber = '972506022233';
                                const message = 'שלום! יש לי שאלה או הערה בנוגע ל-myZadik';
                                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
                                window.open(whatsappUrl, '_blank');
                            }}
                        >
                            צור קשר ב-WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AboutUsScreen;