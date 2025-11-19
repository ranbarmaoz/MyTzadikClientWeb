import React from "react";
import { useNavigate } from "react-router-dom";
import { palette } from "../Hooks/themeSignal";

const HomeIcon = (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 10.5L12 4L21 10.5V20A1 1 0 0 1 20 21H4A1 1 0 0 1 3 20V10.5Z" stroke="#fff" strokeWidth="2" strokeLinejoin="round"/>
        <rect x="8" y="14" width="8" height="7" rx="1" fill="#fff"/>
    </svg>
);

const FloatingHomeButton = () => {
    const navigate = useNavigate();
    return (
        <button
            onClick={() => navigate('/main')}
            style={{
                position: 'fixed',
                right: 16,
                bottom: 16,
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: palette.value.primary.light,
                border: 'none',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1000,
                cursor: 'pointer',
            }}
            aria-label="Home"
        >
            {HomeIcon}
        </button>
    );
};

export default FloatingHomeButton;
