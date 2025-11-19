import React, { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Send, Bot, User, Sparkles, Loader2, Trash2 } from 'lucide-react'
import axiosClient from '../utils/axiosClient'
import { useDispatch, useSelector } from 'react-redux'
import { addMessage } from '../slices/chatSlice'

function ChatAi({ problem }) {
    const [messages, setMessages] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const { register, handleSubmit, reset, formState: { errors, isValid } } = useForm();
    const messagesEndRef = useRef(null);
    const dispatch = useDispatch();
    const chatData = useSelector((state) => state.chat);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, chatData])

    const onSubmit = async (data) => {
        if (!data.message.trim()) return;

        const userMessage = { role: 'user', parts: [{ text: data.message.trim() }] };
        setMessages(prev => [...prev, userMessage]);
        dispatch(addMessage(userMessage));
        reset();
        setIsLoading(true);

        try {
            const response = await axiosClient.post('/chat/ai', {
                messages: (messages.length !== 0) ? [...messages, userMessage] : userMessage,
                title: problem.title,
                description: problem.description,
                testCases: problem.visibleTestCases,
                startCode: problem.startCode
            });

            const botMessage = { role: 'model', parts: [{ text: response?.data?.message }] };
            setMessages(prev => [...prev, botMessage]);
            dispatch(addMessage(botMessage));

        } catch (error) {
            console.error("API Error:", error);
            const errorMessage = { 
                role: 'model', 
                parts: [{ text: "Sorry, I'm having trouble responding right now. Please try again later." }] 
            };
            setMessages(prev => [...prev, errorMessage]);
            dispatch(addMessage(errorMessage));
        } finally {
            setIsLoading(false);
        }
    }


    const formatMessage = (text) => {
        // Simple markdown-like formatting
        return text.split('\n').map((line, index) => (
            <span key={index}>
                {line}
                {index < text.split('\n').length - 1 && <br />}
            </span>
        ));
    }

    return (
        <div className="flex flex-col h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 overflow-hidden">
     
            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatData?.length === 0 ? (
                    <div className="flex h-[90%] flex-col items-center justify-center  text-center space-y-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-500/20 to-blue-600/20 rounded-2xl flex items-center justify-center">
                            <Sparkles className="w-8 h-8 text-purple-400" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-2">
                                Welcome to AI Assistant!
                            </h3>
                            <p className="text-gray-400 text-sm max-w-md">
                                Ask me about the problem, request hints, or get help with your solution. 
                                I'm here to help you understand and solve this coding challenge.
                            </p>
                        </div>
                        <div className="bg-gray-700/30 border border-gray-600 rounded-xl p-4 max-w-md">
                            <h4 className="text-sm font-semibold text-white mb-2">Try asking:</h4>
                            <div className="space-y-2 text-left">
                                <p className="text-gray-400 text-sm">• "Can you explain the problem?"</p>
                                <p className="text-gray-400 text-sm">• "Give me a hint for the solution"</p>
                                <p className="text-gray-400 text-sm">• "What's the time complexity?"</p>
                                <p className="text-gray-400 text-sm">• "Help me debug my code"</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    chatData?.map((msg, index) => (
                        <div 
                            key={index} 
                            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} group`}
                        >
                            <div className={`flex items-start space-x-3 max-w-[85%] ${
                                msg.role === "user" ? "flex-row-reverse space-x-reverse" : ""
                            }`}>
                                {/* Avatar */}
                                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                                    msg.role === "user" 
                                        ? "bg-gradient-to-r from-blue-500 to-cyan-500" 
                                        : "bg-gradient-to-r from-purple-500 to-pink-500"
                                }`}>
                                    {msg.role === "user" ? (
                                        <User className="w-4 h-4 text-white" />
                                    ) : (
                                        <Bot className="w-4 h-4 text-white" />
                                    )}
                                </div>

                                {/* Message Bubble */}
                                <div className={`rounded-2xl px-4 py-3 ${
                                    msg.role === "user"
                                        ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                                        : "bg-gray-700/50 border border-gray-600 text-gray-100 backdrop-blur-sm"
                                }`}>
                                    <div className="text-sm leading-relaxed whitespace-pre-wrap">
                                        {formatMessage(msg.parts[0].text)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}

                {/* Loading Indicator */}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="flex items-start space-x-3 max-w-[85%]">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                                <Bot className="w-4 h-4 text-white" />
                            </div>
                            <div className="bg-gray-700/50 border border-gray-600 rounded-2xl px-4 py-3 backdrop-blur-sm">
                                <div className="flex items-center space-x-2 text-gray-400">
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span className="text-sm">AI is thinking...</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <div className="border-t border-gray-700 bg-gray-800/30 backdrop-blur-sm p-4">
                <form 
                    onSubmit={handleSubmit(onSubmit)} 
                    className="flex items-end space-x-3"
                >
                    <div className="flex-1 relative">
                        <input 
                            placeholder="Ask about the problem, get hints, or debug your code..." 
                            className={`w-full bg-gray-700/50 border rounded-2xl px-4 py-3 pr-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                                errors.message ? 'border-red-500' : 'border-gray-600'
                            }`}
                            {...register("message", { 
                                required: "Message is required", 
                                minLength: { value: 2, message: "Message must be at least 2 characters" },
                                maxLength: { value: 1000, message: "Message is too long" }
                            })}
                        />
                        {errors.message && (
                            <div className="absolute -top-2 left-4 px-2 bg-gray-800 text-red-400 text-xs rounded">
                                {errors.message.message}
                            </div>
                        )}
                    </div>
                    <button 
                        type="submit" 
                        disabled={!isValid || isLoading}
                        className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
                            isValid && !isLoading
                                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg hover:shadow-blue-500/25'
                                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        }`}
                    >
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <Send className="w-5 h-5" />
                        )}
                    </button>
                </form>
                
                {/* Character Count & Tips */}
                <div className="flex justify-between items-center mt-2 px-1">
                    <div className="text-xs text-gray-500">
                        Press Enter to send • Shift+Enter for new line
                    </div>
                    <div className="text-xs text-gray-500">
                        {chatData?.length || 0} messages
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChatAi