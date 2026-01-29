import React from 'react';
import './CharacterCard.css';

const CharacterCard = ({ character }) => {
    return (
        <div className="character-card" style={{ '--char-color': character.color }}>
            <div className="avatar-container">
                <img src={character.avatar} alt={character.name} />
                <div className={`status-dot ${character.status}`}></div>
            </div>
            <div className="char-info">
                <div className="char-name">{character.name}</div>
                <div className="char-role">{character.role}</div>
            </div>
        </div>
    );
};

export default CharacterCard;
