import React from 'react';
import './ProfileCard.css';

const ProfileCard = ({ name, title, description, imageUrl }) => {
    return (
        <div className="profile-card">
            <div className="profile-image-container">
                <img src={imageUrl} alt={name} className="profile-image" />
            </div>
            <div className="profile-content">
                <h3 className="profile-name">{name}</h3>
                <p className="profile-title">{title}</p>
                <p className="profile-description">{description}</p>
            </div>
        </div>
    );
};

export default ProfileCard;
