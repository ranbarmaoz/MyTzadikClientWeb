import React, { useState } from 'react';
import { palette } from "../Hooks/themeSignal";

const ActionCard = ({ icon, title, subtitle, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: 'white',
        borderRadius: 16,
        padding: '32px 24px',
        boxShadow: isHovered
          ? '0 12px 32px rgba(0, 0, 0, 0.18)'
          : '0 4px 16px rgba(0, 0, 0, 0.1)',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 16,
        minHeight: 200,
        justifyContent: 'center',
      }}
    >
      {/* Icon Container */}
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${palette.value.primary.light}, ${palette.value.primary.main})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2rem',
          color: 'white',
          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
          transition: 'transform 0.3s ease',
          transform: isHovered ? 'scale(1.1) rotate(5deg)' : 'scale(1) rotate(0)',
        }}
      >
        {icon}
      </div>

      {/* Title */}
      <h3
        style={{
          fontSize: '1.4rem',
          fontWeight: 700,
          color: palette.value.text,
          margin: 0,
          lineHeight: 1.3,
        }}
      >
        {title}
      </h3>

      {/* Subtitle */}
      <p
        style={{
          fontSize: '0.95rem',
          color: '#666',
          margin: 0,
          lineHeight: 1.5,
          fontWeight: 400,
        }}
      >
        {subtitle}
      </p>

      {/* Arrow indicator */}
      <div
        style={{
          marginTop: 'auto',
          fontSize: '1.2rem',
          color: palette.value.primary.main,
          transition: 'transform 0.3s ease',
          transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
        }}
      >
        ←
      </div>
    </div>
  );
};

export default ActionCard;
