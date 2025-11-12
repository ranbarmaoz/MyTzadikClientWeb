import React, { useState } from 'react';
import { useSettings } from "../Hooks/useSettings";
import Input from '../Components/Input';

export default function ContactUsScreen() {
    const settings = useSettings();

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
        return (e) => {
            setForm((s) => ({ ...s, [field]: e.target.value }));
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
            // Replace with your real API endpoint
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });

            if (!res.ok) throw new Error('Network response was not ok');

            setForm({ name: '', email: '', subject: '', message: '' });
            setSuccess(settings.texts.MESSAGE_SENT_SUCCESS || 'Your message has been sent. We will contact you soon.');
        } catch (err) {
            setErrors({ submit: settings.texts.FAILED_TO_SEND_MESSAGE || 'Failed to send message. Please try again later.' });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="contact-us-screen" style={{ maxWidth: 820, margin: '0 auto', padding: 20 }}>
            <h1>{settings.texts.CONTACT_US || 'Contact Us'}</h1>
            <p>{settings.texts.CONTACT_US_SUBTITLE || 'We would love to hear from you. Fill the form below and we will get back to you.'}</p>

            <form onSubmit={handleSubmit} noValidate>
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
                        onChange={handleChange('message')}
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

                {errors.submit && <div style={{ color: '#d9534f', marginBottom: 12 }}>{errors.submit}</div>}
                {success && <div style={{ color: '#28a745', marginBottom: 12 }}>{success}</div>}

                <button type="submit" disabled={submitting} style={{ padding: '10px 16px', cursor: submitting ? 'not-allowed' : 'pointer' }}>
                    {submitting ? settings.texts.SENDING || 'Sending...' : settings.texts.SEND_MESSAGE || 'Send Message'}
                </button>
            </form>
        </div>
    );
}