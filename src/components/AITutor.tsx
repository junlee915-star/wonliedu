'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Loader2 } from 'lucide-react';

export default function AITutor() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string, id: string }[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = { role: 'user' as const, content: input, id: Date.now().toString() };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: [...messages, userMessage] }),
            });

            if (!response.ok) throw new Error('Network response was not ok');
            if (!response.body) return;

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let done = false;
            let assistantMessage = { role: 'assistant' as const, content: '', id: (Date.now() + 1).toString() };

            setMessages(prev => [...prev, assistantMessage]);

            while (!done) {
                const { value, done: doneReading } = await reader.read();
                done = doneReading;
                if (value) {
                    const chunk = decoder.decode(value, { stream: true });
                    assistantMessage.content += chunk;
                    setMessages(prev => {
                        const newMessages = [...prev];
                        newMessages[newMessages.length - 1] = { ...assistantMessage };
                        return newMessages;
                    });
                }
            }
        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => [...prev, { role: 'assistant', content: '죄송합니다. 오류가 발생했습니다.', id: Date.now().toString() }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleQuickQuestion = (text: string) => {
        setInput(text);
    };


    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 p-4 rounded-full shadow-lg transition-all duration-300 z-50 flex items-center gap-2 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100 bg-secondary hover:bg-yellow-600 text-white'
                    }`}
            >
                <MessageCircle size={24} />
                <span className="font-bold hidden md:inline">AI 원리 튜터</span>
            </button>

            {/* Chat Window */}
            <div
                className={`fixed bottom-6 right-6 w-[90vw] md:w-[400px] h-[600px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col transition-all duration-300 transform border border-gray-200 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0 pointer-events-none'
                    }`}
            >
                {/* Header */}
                <div className="bg-primary text-white p-4 rounded-t-2xl flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-2 rounded-full">
                            <Bot size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold">AI 원리 튜터</h3>
                            <p className="text-xs text-blue-100">원리강론, 통일사상 기반 답변</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-white/80 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Messages Field */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                    {messages.length === 0 && (
                        <div className="text-center text-gray-500 mt-10">
                            <Bot size={48} className="mx-auto mb-4 text-gray-300" />
                            <p className="mb-2">안녕하세요! 원리 학습을 도와드릴게요.</p>
                            <div className="flex flex-wrap gap-2 justify-center mt-4">
                                <button className="text-xs bg-white border border-gray-200 px-3 py-1 rounded-full hover:bg-gray-100" onClick={() => handleQuickQuestion('타락의 동기가 무엇인가요?')}>
                                    타락의 동기가 무엇인가요?
                                </button>
                                <button className="text-xs bg-white border border-gray-200 px-3 py-1 rounded-full hover:bg-gray-100" onClick={() => handleQuickQuestion('두익사상이란?')}>
                                    두익사상이란?
                                </button>
                            </div>
                        </div>
                    )}

                    {messages.map((m) => (
                        <div
                            key={m.id}
                            className={`flex items-start gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''
                                }`}
                        >
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === 'user' ? 'bg-secondary' : 'bg-primary'
                                    }`}
                            >
                                {m.role === 'user' ? <User size={16} className="text-white" /> : <Bot size={16} className="text-white" />}
                            </div>
                            <div
                                className={`p-3 rounded-2xl max-w-[80%] text-sm ${m.role === 'user'
                                    ? 'bg-secondary text-white rounded-tr-none'
                                    : 'bg-white text-gray-800 border border-gray-100 shadow-sm rounded-tl-none'
                                    }`}
                            >
                                <p className="leading-relaxed whitespace-pre-wrap">{m.content}</p>
                                {m.role === 'assistant' && !isLoading && (
                                    <div className="mt-2 text-xs opacity-70 border-t border-gray-200 pt-1">
                                        출처: 원리강론 p.45 / 통일사상요강
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-center gap-2 text-gray-400 text-sm ml-10">
                            <Loader2 className="animate-spin" size={16} />
                            답변을 생성하고 있습니다...
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSubmit} className="p-4 border-t border-gray-100 bg-white rounded-b-2xl">
                    <div className="relative">
                        <input
                            className="w-full p-3 pr-12 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                            value={input}
                            placeholder="질문을 입력하세요..."
                            onChange={handleInputChange}
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-lg hover:bg-blue-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Send size={16} />
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
