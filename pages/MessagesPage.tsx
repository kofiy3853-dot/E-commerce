import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useMessaging } from '../hooks/useMessaging';
import Button from '../components/Button';
import { Conversation } from '../types';

const MessagesPage: React.FC = () => {
    const { user } = useAuth();
    const { conversations, getConversationById, sendMessage, getParticipantDetails } = useMessaging();
    const { conversationId } = useParams<{ conversationId: string }>();
    const navigate = useNavigate();

    const [newMessage, setNewMessage] = useState('');

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const myConversations = useMemo(() => {
        if (!user) return [];
        return conversations
            .filter(c => c.participantIds.includes(user.id))
            .sort((a, b) => {
                const lastMsgA = a.messages[a.messages.length - 1]?.timestamp || 0;
                const lastMsgB = b.messages[b.messages.length - 1]?.timestamp || 0;
                return lastMsgB - lastMsgA;
            });
    }, [conversations, user]);

    const activeConversation = useMemo(() => {
        if (!conversationId) return null;
        return getConversationById(conversationId);
    }, [conversationId, getConversationById]);

    const participant = useMemo(() => {
        if (!activeConversation) return null;
        return getParticipantDetails(activeConversation.participantIds);
    }, [activeConversation, getParticipantDetails]);
    
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [activeConversation?.messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !conversationId) return;
        sendMessage(conversationId, newMessage);
        setNewMessage('');
    };

    if (!user) return null;

    const ConversationListItem: React.FC<{ conv: Conversation }> = ({ conv }) => {
        const otherUser = getParticipantDetails(conv.participantIds);
        const lastMessage = conv.messages[conv.messages.length - 1];
        const isActive = conv.id === conversationId;
        return (
            <Link to={`/messages/${conv.id}`} className={`block p-4 border-b hover:bg-slate-50 ${isActive ? 'bg-teal-50' : ''}`}>
                <div className="flex items-center">
                    <img src={otherUser?.avatarUrl} alt={otherUser?.name} className="w-12 h-12 rounded-full mr-3" />
                    <div className="flex-grow truncate">
                        <p className="font-semibold text-on-surface">{otherUser?.name}</p>
                        <p className="text-sm text-on-surface-secondary truncate">{lastMessage?.text || 'No messages yet'}</p>
                    </div>
                </div>
            </Link>
        )
    };

    return (
        <div className="bg-surface rounded-lg shadow-lg h-[75vh] flex">
            {/* Left Panel: Conversation List */}
            <div className={`w-full md:w-1/3 border-r overflow-y-auto ${conversationId ? 'hidden md:block' : 'block'}`}>
                <div className="p-4 border-b">
                    <h1 className="text-xl font-bold text-on-surface">Messages</h1>
                </div>
                {myConversations.length > 0 ? (
                    <div>
                        {myConversations.map(conv => <ConversationListItem key={conv.id} conv={conv} />)}
                    </div>
                ) : (
                    <p className="p-4 text-on-surface-secondary">No conversations yet.</p>
                )}
            </div>

            {/* Right Panel: Active Conversation */}
            <div className={`w-full md:w-2/3 flex flex-col ${conversationId ? 'flex' : 'hidden md:flex'}`}>
                {activeConversation && participant ? (
                    <>
                        <div className="p-4 border-b flex items-center">
                             <button className="md:hidden mr-4 text-primary" onClick={() => navigate('/messages')}>&larr;</button>
                            <img src={participant.avatarUrl} alt={participant.name} className="w-10 h-10 rounded-full mr-3" />
                            <h2 className="text-lg font-semibold">{participant.name}</h2>
                        </div>
                        <div className="flex-grow p-4 overflow-y-auto bg-slate-50">
                            <div className="space-y-4">
                                {activeConversation.messages.map(msg => (
                                    <div key={msg.id} className={`flex ${msg.senderId === user.id ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${msg.senderId === user.id ? 'bg-primary text-white' : 'bg-slate-200 text-on-surface'}`}>
                                            <p>{msg.text}</p>
                                            <p className={`text-xs mt-1 ${msg.senderId === user.id ? 'text-teal-100' : 'text-on-surface-secondary'}`}>{new Date(msg.timestamp).toLocaleTimeString()}</p>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>
                        </div>
                        <div className="p-4 border-t bg-surface">
                            <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                                <input
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type a message..."
                                    className="flex-grow px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                                <Button type="submit" className="rounded-full !p-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                                    </svg>
                                </Button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <div className="text-center text-on-surface-secondary">
                            <p className="text-lg">Select a conversation to start messaging</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MessagesPage;
