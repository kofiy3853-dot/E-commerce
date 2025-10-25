import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Conversation, Message, User } from '../types';
import { MOCK_CONVERSATIONS, MOCK_USERS } from '../constants';
import { useAuth } from './useAuth';

const CONVERSATIONS_STORAGE_KEY = 'marketplace_conversations';

interface MessagingContextType {
  conversations: Conversation[];
  getConversationById: (id: string) => Conversation | undefined;
  sendMessage: (conversationId: string, text: string) => void;
  startConversation: (participantId: string, initialMessageText: string) => string;
  getParticipantDetails: (participantIds: string[]) => User | null;
}

const MessagingContext = createContext<MessagingContextType | undefined>(undefined);

export const MessagingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  
  useEffect(() => {
    // On initial load, try to get conversations from local storage
    const storedConversations = localStorage.getItem(CONVERSATIONS_STORAGE_KEY);
    if (storedConversations) {
      setConversations(JSON.parse(storedConversations));
    } else {
      // Or set the initial mock data
      setConversations(MOCK_CONVERSATIONS);
      localStorage.setItem(CONVERSATIONS_STORAGE_KEY, JSON.stringify(MOCK_CONVERSATIONS));
    }
  }, []);

  const saveConversations = (newConversations: Conversation[]) => {
    setConversations(newConversations);
    localStorage.setItem(CONVERSATIONS_STORAGE_KEY, JSON.stringify(newConversations));
  };
  
  const getConversationById = (id: string) => {
    return conversations.find(c => c.id === id);
  };

  const sendMessage = (conversationId: string, text: string) => {
    if (!user) return;
    
    const newMessage: Message = {
      id: `m${Date.now()}`,
      senderId: user.id,
      text,
      timestamp: Date.now(),
    };

    const updatedConversations = conversations.map(c => {
      if (c.id === conversationId) {
        return { ...c, messages: [...c.messages, newMessage] };
      }
      return c;
    });

    saveConversations(updatedConversations);
  };

  const startConversation = (participantId: string, initialMessageText: string) => {
     if (!user) throw new Error("User must be logged in to start a conversation");

    const participantIds = [user.id, participantId].sort();

    // Check if a conversation already exists
    const existingConversation = conversations.find(c => 
      c.participantIds.length === participantIds.length && 
      c.participantIds.every(id => participantIds.includes(id))
    );

    if (existingConversation) {
      // If an initial message is provided, add it to the existing conversation
      if (initialMessageText) {
          sendMessage(existingConversation.id, initialMessageText);
      }
      return existingConversation.id;
    }
    
    // Create a new conversation
    const initialMessage: Message = {
        id: `m${Date.now()}`,
        senderId: user.id,
        text: initialMessageText,
        timestamp: Date.now(),
    };

    const newConversation: Conversation = {
        id: `c${Date.now()}`,
        participantIds,
        messages: initialMessageText ? [initialMessage] : [],
    };
    
    saveConversations([...conversations, newConversation]);
    return newConversation.id;
  };

  const getParticipantDetails = (participantIds: string[]): User | null => {
    if (!user) return null;
    const otherUserId = participantIds.find(id => id !== user.id);
    // In a real app, you might need to fetch user details from an API
    return MOCK_USERS.find(u => u.id === otherUserId) || null;
  };

  return (
    <MessagingContext.Provider value={{ conversations, getConversationById, sendMessage, startConversation, getParticipantDetails }}>
      {children}
    </MessagingContext.Provider>
  );
};

export const useMessaging = () => {
  const context = useContext(MessagingContext);
  if (context === undefined) {
    throw new Error('useMessaging must be used within a MessagingProvider');
  }
  return context;
};
