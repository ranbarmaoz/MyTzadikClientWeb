import React, { useState } from 'react';
import { FaWhatsapp, FaCheckCircle, FaCrown, FaRocket, FaBolt, FaGift, FaRobot } from 'react-icons/fa';
import { palette } from "../Hooks/themeSignal";
import AIChatDialog from '../Components/AIChatDialog';

const PremiumScreen = () => {
    const [showAIChat, setShowAIChat] = useState(false);

    const handleWhatsAppClick = () => {
        const phoneNumber = '972506022233';
        const message = 'אני מעוניין לרכוש גרסת פרימיום';
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    const handleAIClick = () => {
        setShowAIChat(true);
    };

    const features = [
        {
            icon: <FaBolt />,
            title: "מענה תוך שעה",
            description: "קבלו תמיכה מהירה ומקצועית תוך שעה מעת הפניה"
        },
        {
            icon: <FaRocket />,
            title: "בינה מלאכותית מתקדמת",
            description: "שאלו שאלות מבוססות AI לגבי ציונים ספציפיים וקבלו תשובות מדויקות"
        },
        {
            icon: <FaCheckCircle />,
            title: "תזכורות חכמות",
            description: "קבלו תזכורות אוטומטיות לגבי שעת היציאה שלכם לביקור בציון"
        },
        {
            icon: <FaCheckCircle />,
            title: "השוואת ציונים",
            description: "השוו בין ציונים שונים, מרחקים, זמני נסיעה ועוד"
        },
        {
            icon: <FaGift />,
            title: "פרסום חינם חודש ראשון",
            description: "פרסמו את העסק שלכם באתר שלנו - החודש הראשון לגמרי בחינם!"
        }
    ];

    return (
        <div style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                padding: '40px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
            <div style={{
                maxWidth: 900,
                width: '100%',
                background: 'white',
                borderRadius: 24,
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                overflow: 'hidden'
            }}>
                {/* Premium Header with Gold Gradient */}
                <div style={{
                    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                    padding: '48px 40px',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Decorative circles */}
                    <div style={{
                        position: 'absolute',
                        top: -50,
                        right: -50,
                        width: 200,
                        height: 200,
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.1)',
                    }} />
                    <div style={{
                        position: 'absolute',
                        bottom: -30,
                        left: -30,
                        width: 150,
                        height: 150,
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.1)',
                    }} />

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <FaCrown size={64} color="white" style={{ marginBottom: 16 }} />
                        <h1 style={{
                            fontSize: '3rem',
                            fontWeight: 800,
                            color: 'white',
                            marginBottom: 12,
                            textShadow: '0 4px 12px rgba(0,0,0,0.2)'
                        }}>
                            גרסת פרימיום
                        </h1>
                        <p style={{
                            fontSize: '1.3rem',
                            color: 'white',
                            marginBottom: 24,
                            fontWeight: 500,
                            textShadow: '0 2px 8px rgba(0,0,0,0.1)'
                        }}>
                            שדרגו את החוויה שלכם לרמה הבאה
                        </p>
                        <div style={{
                            display: 'inline-block',
                            background: 'white',
                            padding: '16px 32px',
                            borderRadius: 50,
                            boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
                        }}>
                            <span style={{
                                fontSize: '2.5rem',
                                fontWeight: 800,
                                background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            }}>
                                ₪9.90
                            </span>
                            <span style={{
                                fontSize: '1.1rem',
                                color: '#666',
                                marginRight: 8
                            }}>
                                בלבד!
                            </span>
                        </div>
                    </div>
                </div>

                {/* Features Section */}
                <div style={{ padding: '48px 40px' }}>
                    <h2 style={{
                        fontSize: '2rem',
                        fontWeight: 700,
                        color: palette.value.primary.main,
                        marginBottom: 32,
                        textAlign: 'center'
                    }}>
                        מה כולל החבילה?
                    </h2>

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 24
                    }}>
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                style={{
                                    display: 'flex',
                                    gap: 20,
                                    padding: 24,
                                    background: 'linear-gradient(135deg, #f8f9fc 0%, #e8eaf6 100%)',
                                    borderRadius: 16,
                                    border: '2px solid #e8eaf6',
                                    transition: 'all 0.3s ease',
                                    cursor: 'default'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(102, 126, 234, 0.15)';
                                    e.currentTarget.style.borderColor = palette.value.primary.light;
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                    e.currentTarget.style.borderColor = '#e8eaf6';
                                }}
                            >
                                <div style={{
                                    minWidth: 60,
                                    height: 60,
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    fontSize: '1.5rem',
                                    boxShadow: '0 4px 16px rgba(255, 215, 0, 0.3)'
                                }}>
                                    {feature.icon}
                                </div>
                                <div style={{ flex: 1, textAlign: 'right' }}>
                                    <h3 style={{
                                        fontSize: '1.3rem',
                                        fontWeight: 700,
                                        color: palette.value.text,
                                        marginBottom: 8
                                    }}>
                                        {feature.title}
                                    </h3>
                                    <p style={{
                                        fontSize: '1rem',
                                        color: '#666',
                                        lineHeight: 1.6,
                                        margin: 0
                                    }}>
                                        {feature.description}
                                    </p>
                                    {feature.title === "בינה מלאכותית מתקדמת" && (
                                        <button
                                            onClick={handleAIClick}
                                            style={{
                                                marginTop: 12,
                                                padding: '10px 20px',
                                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: 8,
                                                cursor: 'pointer',
                                                fontWeight: 600,
                                                fontSize: '0.9rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 8,
                                                boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                                                transition: 'all 0.3s ease',
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform = 'translateY(-2px)';
                                                e.currentTarget.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.4)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform = 'translateY(0)';
                                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
                                            }}
                                        >
                                            <FaRobot />
                                            לדוגמה - גרסת בטא
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div style={{
                        marginTop: 48,
                        textAlign: 'center'
                    }}>
                        <p style={{
                            fontSize: '1.2rem',
                            color: '#666',
                            marginBottom: 24,
                            fontWeight: 500
                        }}>
                            מוכנים להצטרף לגרסת הפרימיום? 🚀
                        </p>
                        <button
                            onClick={handleWhatsAppClick}
                            style={{
                                width: '100%',
                                maxWidth: 500,
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 16,
                                padding: '24px 48px',
                                background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                                color: 'white',
                                border: 'none',
                                borderRadius: 50,
                                fontSize: '1.4rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                boxShadow: '0 8px 32px rgba(37, 211, 102, 0.4)',
                                transition: 'all 0.3s ease',
                                transform: 'translateY(0)'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-6px)';
                                e.currentTarget.style.boxShadow = '0 12px 40px rgba(37, 211, 102, 0.5)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 8px 32px rgba(37, 211, 102, 0.4)';
                            }}
                        >
                            <FaWhatsapp size={32} />
                            <span>צרו קשר עוד היום בוואטסאפ</span>
                        </button>
                        <p style={{
                            marginTop: 16,
                            fontSize: '0.95rem',
                            color: '#888',
                            fontStyle: 'italic'
                        }}>
                            נחזור אליכם תוך שעה! ⚡
                        </p>
                    </div>

                    {/* Trust badges */}
                    <div style={{
                        marginTop: 48,
                        padding: 24,
                        background: 'linear-gradient(135deg, #fff9e6 0%, #ffe6e6 100%)',
                        borderRadius: 16,
                        textAlign: 'center'
                    }}>
                        <p style={{
                            fontSize: '1.1rem',
                            color: '#666',
                            margin: 0,
                            lineHeight: 1.6
                        }}>
                            <strong style={{ color: palette.value.primary.main }}>💎 הצטרפו למאות משתמשים מרוצים</strong> שכבר משתמשים בגרסת הפרימיום!
                        </p>
                    </div>
                </div>
            </div>

            {/* AI Chat Dialog */}
            <AIChatDialog
                isOpen={showAIChat}
                onClose={() => setShowAIChat(false)}
            />
        </div>
    );
};

export default PremiumScreen;
