import React from 'react';
import { useGame } from '../context/GameContext';
import './ChatMessage.css';

const ChatMessage = ({ message }) => {
    const { getCharacter } = useGame();

    const isUser = message.senderId === 'user';
    const isSystem = message.senderId === 'system';

    let senderName = 'Unknown';
    let senderAvatar = null;
    let senderColor = 'var(--text-muted)';
    let senderRole = '';

    if (isUser) {
        senderName = 'You';
        senderColor = 'var(--text-main)';
    } else if (isSystem) {
        senderName = 'World';
        senderColor = 'var(--accent-secondary)';
    } else {
        const char = getCharacter(message.senderId);
        if (char) {
            senderName = char.name;
            senderAvatar = char.avatar;
            senderColor = char.color;
            senderRole = char.role;
        }
    }

    return (
        <div className={`message-row ${isUser ? 'user-row' : ''} ${isSystem ? 'system-row' : ''}`}>
            {!isUser && !isSystem && senderAvatar && (
                <div className="message-avatar">
                    <img src={senderAvatar} alt={senderName} style={{ borderColor: senderColor }} />
                </div>
            )}

            <div className="message-content glass-panel" style={{ '--sender-color': senderColor }}>
                {!isSystem && <div className="message-header">
                    <span className="sender-name" style={{ color: senderColor }}>{senderName}</span>
                    {!isUser && <span className="sender-role">{senderRole}</span>}
                </div>}

                <div className={`message-text ${isSystem ? 'system-text' : ''}`}>
                    {message.text}
                </div>
            </div>
        </div>
    );
};

export default ChatMessage;
