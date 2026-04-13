import { View, Text, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Bot } from 'lucide-react-native';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'ai';
    timestamp: Date;
}

export default function AIChatScreen() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: "Hi! I'm Bloom AI, your pregnancy companion. How can I help you today?",
            sender: 'ai',
            timestamp: new Date(),
        },
    ]);
    const [inputText, setInputText] = useState('');
    const scrollViewRef = useRef<ScrollView>(null);

    const mockAIResponse = (userMessage: string): string => {
        const lowerMessage = userMessage.toLowerCase();

        if (lowerMessage.includes('kick') || lowerMessage.includes('movement')) {
            return "Baby movements typically start around 18-25 weeks. You should feel at least 10 movements in 2 hours. If you notice decreased movement, contact your healthcare provider.";
        } else if (lowerMessage.includes('diet') || lowerMessage.includes('food') || lowerMessage.includes('eat')) {
            return "A balanced diet is crucial! Focus on: lean proteins, whole grains, fruits, vegetables, and dairy. Avoid raw fish, unpasteurized cheese, and deli meats. Stay hydrated!";
        } else if (lowerMessage.includes('exercise') || lowerMessage.includes('workout')) {
            return "Moderate exercise is great during pregnancy! Try walking, swimming, or prenatal yoga. Aim for 30 minutes most days. Always consult your doctor before starting new exercises.";
        } else if (lowerMessage.includes('symptom') || lowerMessage.includes('pain') || lowerMessage.includes('feel')) {
            return "I can provide general information, but please consult your healthcare provider for specific symptoms. Common pregnancy symptoms include nausea, fatigue, and back pain. Severe pain or bleeding requires immediate medical attention.";
        } else {
            return "That's a great question! While I can provide general pregnancy information, always consult your healthcare provider for personalized medical advice. Is there something specific about your pregnancy journey I can help with?";
        }
    };

    const handleSend = () => {
        if (inputText.trim() === '') return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: inputText,
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInputText('');

        // Simulate AI response after a delay
        setTimeout(() => {
            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: mockAIResponse(inputText),
                sender: 'ai',
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, aiMessage]);
        }, 1000);
    };

    useEffect(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
    }, [messages]);

    return (
        <KeyboardAvoidingView
            className="flex-1 bg-[#0f0a1a]"
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={100}
        >
            {/* Header */}
            <View className="px-6 pt-16 pb-4 bg-gradient-to-br from-purple-900/50 to-purple-800/30 border-b border-purple-500/30">
                <View className="flex-row items-center">
                    <View className="w-12 h-12 rounded-full bg-purple-500/30 items-center justify-center mr-3">
                        <Bot size={24} color="#c084fc" />
                    </View>
                    <View>
                        <Text className="text-white text-xl font-bold">Bloom AI</Text>
                        <View className="flex-row items-center">
                            <View className="w-2 h-2 rounded-full bg-green-400 mr-2" />
                            <Text className="text-purple-300 text-sm">Online</Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* Messages */}
            <ScrollView
                ref={scrollViewRef}
                className="flex-1 px-6 py-4"
                showsVerticalScrollIndicator={false}
            >
                {messages.map((message) => (
                    <View
                        key={message.id}
                        className={`mb-4 ${message.sender === 'user' ? 'items-end' : 'items-start'}`}
                    >
                        <View
                            className={`max-w-[80%] rounded-2xl p-4 ${message.sender === 'user'
                                    ? 'bg-purple-600'
                                    : 'bg-purple-900/50 border border-purple-500/30'
                                }`}
                        >
                            {message.sender === 'ai' && (
                                <View className="flex-row items-center mb-2">
                                    <Sparkles size={14} color="#c084fc" />
                                    <Text className="text-purple-300 text-xs font-semibold ml-1">AI</Text>
                                </View>
                            )}
                            <Text className="text-white text-base leading-6">
                                {message.text}
                            </Text>
                        </View>
                    </View>
                ))}
            </ScrollView>

            {/* Input */}
            <View className="px-6 py-4 bg-purple-900/30 border-t border-purple-500/30">
                <View className="flex-row items-center bg-purple-900/50 rounded-full px-4 py-2 border border-purple-500/30">
                    <TextInput
                        className="flex-1 text-white text-base py-2"
                        placeholder="Ask me anything..."
                        placeholderTextColor="#9333ea"
                        value={inputText}
                        onChangeText={setInputText}
                        onSubmitEditing={handleSend}
                        multiline
                    />
                    <TouchableOpacity
                        onPress={handleSend}
                        className="ml-2 w-10 h-10 rounded-full bg-purple-600 items-center justify-center"
                        activeOpacity={0.7}
                    >
                        <Send size={20} color="#ffffff" />
                    </TouchableOpacity>
                </View>
                <Text className="text-purple-400 text-xs text-center mt-2">
                    AI responses are for informational purposes only
                </Text>
            </View>
        </KeyboardAvoidingView>
    );
}
