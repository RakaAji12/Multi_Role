import React, { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext();

export const useGame = () => useContext(GameContext);

const MOCK_CHARACTERS = [
    {
        id: 'char_1',
        name: 'Eldrin',
        role: 'The Archive Keeper',
        avatar: 'https://i.pravatar.cc/150?u=eldrin',
        personality: 'Cryptic, dusty, obsessed with forgotten lore.',
        status: 'reading',
        color: '#bd00ff'
    },
    {
        id: 'char_2',
        name: 'Kael',
        role: 'Mercenary Captain',
        avatar: 'https://i.pravatar.cc/150?u=kael',
        personality: 'Pragmatic, exhausted, protective of the group.',
        status: 'alert',
        color: '#00f3ff'
    },
    {
        id: 'char_3',
        name: 'Lyra',
        role: 'Street Thief',
        avatar: 'https://i.pravatar.cc/150?u=lyra',
        personality: 'Cheeky, quick-witted, hides a heart of gold.',
        status: 'idle',
        color: '#00ff9d'
    }
];

const INITIAL_MESSAGES = [
    {
        id: 'msg_0',
        senderId: 'system',
        text: 'You enter the dimly lit archive. Dust motes dance in the shaft of light from the high window.',
        timestamp: Date.now() - 10000
    },
    {
        id: 'msg_1',
        senderId: 'char_1',
        text: 'Ah, visitors. Please, do not touch the bound tomes on the left. They bite.',
        timestamp: Date.now() - 5000
    }
];

export const GameProvider = ({ children }) => {
    const [characters, setCharacters] = useState(MOCK_CHARACTERS);
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [isSimulating, setIsSimulating] = useState(false);

    // Simple formatting helper
    const addMessage = (senderId, text) => {
        const newMessage = {
            id: `msg_${Date.now()}`,
            senderId,
            text,
            timestamp: Date.now()
        };
        setMessages(prev => [...prev, newMessage]);
    };

    const sendMessage = async (text) => {
        addMessage('user', text);
        setIsSimulating(true);

        // MOCK SIMULATION LOGIC
        // In a real app, this would call an LLM API
        setTimeout(() => {
            // Pick a random character to respond
            const randomChar = characters[Math.floor(Math.random() * characters.length)];

            const responses = [
                "Interesting point.",
                "I wouldn't advise that.",
                "Did you hear something?",
                "the scrolls mention this...",
                "Let's move on."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];

            addMessage(randomChar.id, randomResponse);
            setIsSimulating(false);
        }, 1500);
    };

    const getCharacter = (id) => characters.find(c => c.id === id);

    return (
        <GameContext.Provider value={{
            characters,
            messages,
            isSimulating,
            sendMessage,
            getCharacter
        }}>
            {children}
        </GameContext.Provider>
    );
};
