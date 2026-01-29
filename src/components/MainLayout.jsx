import React, { useState, useRef, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import CharacterCard from './CharacterCard';
import ChatMessage from './ChatMessage';
import './MainLayout.css';

const MainLayout = () => {
    const { characters, messages, sendMessage, isSimulating } = useGame();
    const [inputValue, setInputValue] = useState('');
    const chatEndRef = useRef(null);

    const handleSend = () => {
        if (!inputValue.trim()) return;
        sendMessage(inputValue);
        setInputValue('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSend();
    };

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="main-layout">
            <aside className="sidebar glass-panel">
                <div className="sidebar-header">
                    <h2 className="text-gradient">Roleplay World</h2>
                </div>
                <div className="character-list">
                    {characters.map(char => (
                        <CharacterCard key={char.id} character={char} />
                    ))}
                </div>
            </aside>
            <main className="chat-container">
                <div className="chat-history">
                    {messages.map(msg => (
                        <ChatMessage key={msg.id} message={msg} />
                    ))}
                    {isSimulating && (
                        <div className="system-message loading">
                            <span className="typing-dots">Characters are thinking...</span>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>
                <div className="input-area glass-panel">
                    <input
                        type="text"
                        placeholder="Speak to the group..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={isSimulating}
                        autoFocus
                    />
                    <button onClick={handleSend} disabled={isSimulating}>
                        {isSimulating ? '...' : 'Send'}
                    </button>
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
