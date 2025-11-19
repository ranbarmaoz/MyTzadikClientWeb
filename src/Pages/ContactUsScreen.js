import React, { useState, useEffect } from 'react';
import { useSettings } from "../Hooks/useSettings";
import Input from '../Components/Input';
import { FaWhatsapp, FaEnvelope, FaUser, FaPaperPlane } from 'react-icons/fa';
import { palette } from "../Hooks/themeSignal";
import emailjs from '@emailjs/browser';

export default function ContactUsScreen() {
    const settings = useSettings();

    // Initialize EmailJS with public key
    useEffect(() => {
        const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
        if (publicKey) {
            emailjs.init(publicKey);
            console.log('EmailJS initialized successfully');
        } else {
            console.error('EmailJS Public Key not found in environment variables');
        }
    }, []);

    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState('');

    function handleChange(field) {
        return (value) => {
            setForm((s) => ({ ...s, [field]: value }));
            setErrors((s) => ({ ...s, [field]: undefined }));
            setSuccess('');
        };
    }

    function validate() {
        const err = {};
        if (!form.name.trim()) err.name = settings.texts.PLEASE_ENTER_NAME || 'Please enter your name';
        if (!form.email.trim()) err.email = settings.texts.PLEASE_ENTER_EMAIL || 'Please enter your email';
        else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = settings.texts.PLEASE_ENTER_VALID_EMAIL || 'Please enter a valid email';
        if (!form.message.trim()) err.message = settings.texts.PLEASE_ENTER_MESSAGE || 'Please enter a message';
        return err;
    }

   async function handleSubmit(e) {
    e.preventDefault();
    setSuccess('');

    const err = validate();
    if (Object.keys(err).length) {
        setErrors(err);
        return;
    }

    setSubmitting(true);
    try {
        const serviceID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
        const templateID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;

        console.log("Sending email with:", { serviceID, templateID });

        const response = await emailjs.send(
            serviceID,
            templateID,
            {
                from_name: form.name,
                from_email: form.email,
                subject: form.subject || "No Subject",
                message: form.message,
                to_email: "myzadik@gmail.com"
            }
        );

        console.log("Email sent successfully!", response);

        setForm({
            name: "",
            email: "",
            subject: "",
            message: ""
        });

        setSuccess("ההודעה נשלחה בהצלחה!");
    } catch (error) {
        console.error("EmailJS error:", error);
        setErrors({
            submit: "שגיאה בשליחת ההודעה. אנא נסה שוב מאוחר יותר."
        });
    } finally {
        setSubmitting(false);
    }
}


    const handleWhatsAppClick = () => {
        const phoneNumber = '972506022233'; // +972 506022233
        const message = 'שלום, אני מעוניין ליצור קשר';
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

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
                maxWidth: 600,
                width: '100%',
                background: 'white',
                borderRadius: 24,
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                padding: '48px 40px',
                textAlign: 'center'
            }}>
                {/* Header */}
                <h1 style={{
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    color: palette.value.primary.main,
                    marginBottom: 12,
                    textAlign: 'center'
                }}>
                    {settings.texts.CONTACT_US || 'צור קשר'}
                </h1>
                <p style={{
                    fontSize: '1.1rem',
                    color: '#666',
                    marginBottom: 40,
                    lineHeight: 1.6,
                    textAlign: 'center'
                }}>
                    {settings.texts.CONTACT_US_SUBTITLE || 'נשמח לשמוע ממך! בחר את דרך התקשורת המועדפת עליך'}
                </p>

                {/* WhatsApp Button - Primary CTA */}
                <div style={{ marginBottom: 32 }}>
                    <button
                        type="button"
                        onClick={handleWhatsAppClick}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 16,
                            padding: '20px 32px',
                            backgroundColor: '#25D366',
                            color: 'white',
                            border: 'none',
                            borderRadius: 16,
                            fontSize: '1.3rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            boxShadow: '0 8px 24px rgba(37, 211, 102, 0.4)',
                            transition: 'all 0.3s ease',
                            transform: 'translateY(0)'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#128C7E';
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 12px 32px rgba(37, 211, 102, 0.5)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#25D366';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 8px 24px rgba(37, 211, 102, 0.4)';
                        }}
                    >
                        <FaWhatsapp size={32} />
                        <span>שלח הודעה בוואטסאפ</span>
                    </button>
                    <p style={{
                        marginTop: 12,
                        fontSize: '0.9rem',
                        color: '#888',
                        textAlign: 'center'
                    }}>
                        הדרך המהירה ביותר לקבל מענה
                    </p>
                </div>

                {/* Divider */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    margin: '32px 0',
                    gap: 16
                }}>
                    <div style={{ flex: 1, height: 1, background: '#e0e0e0' }} />
                    <span style={{ color: '#999', fontSize: '0.95rem', fontWeight: 500 }}>
                        או השאר לנו הודעה
                    </span>
                    <div style={{ flex: 1, height: 1, background: '#e0e0e0' }} />
                </div>

                {/* Contact Form */}
                <form onSubmit={handleSubmit} noValidate style={{ textAlign: 'right' }}>
                <Input
                    label={settings.texts.NAME || 'Name'}
                    value={form.name}
                    onChange={handleChange('name')}
                    error={errors.name}
                    name="name"
                    placeholder={settings.texts.YOUR_FULL_NAME || 'Your full name'}
                />

                <Input
                    label={settings.texts.EMAIL || 'Email'}
                    value={form.email}
                    onChange={handleChange('email')}
                    error={errors.email}
                    name="email"
                    type="email"
                    placeholder={settings.texts.YOUR_EMAIL || 'you@example.com'}
                />

                <Input
                    label={settings.texts.SUBJECT || 'Subject'}
                    value={form.subject}
                    onChange={handleChange('subject')}
                    error={errors.subject}
                    name="subject"
                    placeholder={settings.texts.SUBJECT_OPTIONAL || 'Subject (optional)'}
                />

                {/* If your Input component supports multiline/textarea, replace this with Input type="textarea" */}
                <div style={{ marginBottom: 12 }}>
                    <label style={{ display: 'block', marginBottom: 6 }}>
                        {settings.texts.MESSAGE || 'Message'}
                    </label>
                    <textarea
                        name="message"
                        value={form.message}
                        onChange={(e) => handleChange('message')(e.target.value)}
                        placeholder={settings.texts.WRITE_MESSAGE_HERE || 'Write your message here'}
                        rows={6}
                        style={{
                            width: '100%',
                            padding: '8px 10px',
                            borderColor: errors.message ? '#d9534f' : '#ccc',
                            borderRadius: 4,
                            fontSize: 14,
                            boxSizing: 'border-box'
                        }}
                    />
                    {errors.message && <div style={{ color: '#d9534f', marginTop: 6 }}>{errors.message}</div>}
                </div>

                {errors.submit && (
                    <div style={{
                        color: '#d9534f',
                        background: '#ffe6e6',
                        padding: 12,
                        borderRadius: 8,
                        marginBottom: 16,
                        textAlign: 'center'
                    }}>
                        {errors.submit}
                    </div>
                )}
                {success && (
                    <div style={{
                        color: '#28a745',
                        background: '#e6ffe6',
                        padding: 12,
                        borderRadius: 8,
                        marginBottom: 16,
                        textAlign: 'center'
                    }}>
                        {success}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={submitting}
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 12,
                        padding: '16px 32px',
                        backgroundColor: submitting ? '#ccc' : palette.value.primary.main,
                        color: 'white',
                        border: 'none',
                        borderRadius: 12,
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        cursor: submitting ? 'not-allowed' : 'pointer',
                        boxShadow: submitting ? 'none' : '0 4px 16px rgba(102, 126, 234, 0.4)',
                        transition: 'all 0.3s ease',
                        transform: 'translateY(0)'
                    }}
                    onMouseEnter={(e) => {
                        if (!submitting) {
                            e.currentTarget.style.backgroundColor = palette.value.primary.dark;
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.5)';
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (!submitting) {
                            e.currentTarget.style.backgroundColor = palette.value.primary.main;
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 16px rgba(102, 126, 234, 0.4)';
                        }
                    }}
                >
                    <FaPaperPlane size={18} />
                    <span>{submitting ? (settings.texts.SENDING || 'שולח...') : (settings.texts.SEND_MESSAGE || 'שלח הודעה')}</span>
                </button>
            </form>
            </div>
        </div>
    );
}