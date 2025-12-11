'use client';

import React, { useState, useRef, useEffect, useTransition } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, Loader2, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { ChatMessage } from '@/lib/types';
import { getChatResponseAction } from '@/lib/actions';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from "@/hooks/use-toast";


interface ChatWidgetProps {
    context: string;
}

export default function ChatWidget({ context }: ChatWidgetProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isPending, startTransition] = useTransition();
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const { toast } = useToast();

    const scrollToBottom = () => {
        if (scrollAreaRef.current) {
            const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
            if (viewport) {
                viewport.scrollTop = viewport.scrollHeight;
            }
        }
    };

    useEffect(scrollToBottom, [messages]);
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newUserMessage: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: input };
        const newMessages = [...messages, newUserMessage];
        setMessages(newMessages);
        setInput('');

        startTransition(async () => {
            const { data, error } = await getChatResponseAction(newMessages, context);

            if (error) {
                toast({
                    variant: "destructive",
                    title: "Chat Error",
                    description: error,
                });
                const errorMessage: ChatMessage = { id: crypto.randomUUID(), role: 'assistant', content: "Sorry, I couldn't process your request." };
                setMessages(prev => [...prev, errorMessage]);
            } else if (data) {
                const assistantMessage: ChatMessage = { id: crypto.randomUUID(), role: 'assistant', content: data };
                setMessages(prev => [...prev, assistantMessage]);
            }
        });
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="fixed bottom-24 right-4 md:right-8 w-[calc(100vw-2rem)] max-w-md z-50"
                    >
                        <Card className="shadow-2xl flex flex-col h-[60vh]">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Bot className="w-6 h-6 text-primary"/>
                                    <CardTitle className="font-headline">Financial Assistant</CardTitle>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </CardHeader>
                            <CardContent className="flex-grow overflow-hidden">
                                <ScrollArea className="h-full" ref={scrollAreaRef}>
                                    <div className="p-4 space-y-4">
                                        {messages.map((message) => (
                                            <div key={message.id} className={cn("flex items-start gap-3", message.role === 'user' ? 'justify-end' : 'justify-start')}>
                                                {message.role === 'assistant' && (
                                                    <Avatar className='w-8 h-8'>
                                                         <AvatarFallback className='bg-primary text-primary-foreground'>
                                                            <Bot className="w-5 h-5"/>
                                                         </AvatarFallback>
                                                    </Avatar>
                                                )}
                                                <div className={cn("max-w-[80%] rounded-xl px-4 py-2 text-sm", message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                                                    {message.content}
                                                </div>
                                            </div>
                                        ))}
                                        {isPending && (
                                             <div className="flex items-start gap-3 justify-start">
                                                <Avatar className='w-8 h-8'>
                                                     <AvatarFallback className='bg-primary text-primary-foreground'>
                                                        <Bot className="w-5 h-5"/>
                                                     </AvatarFallback>
                                                </Avatar>
                                                <div className="bg-muted rounded-xl px-4 py-2 text-sm">
                                                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </ScrollArea>
                            </CardContent>
                            <CardFooter>
                                <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
                                    <Input
                                        id="message"
                                        placeholder="Ask about today's news..."
                                        className="flex-1"
                                        autoComplete="off"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        disabled={isPending}
                                    />
                                    <Button type="submit" size="icon" disabled={isPending}>
                                        <Send className="h-4 w-4" />
                                        <span className="sr-only">Send</span>
                                    </Button>
                                </form>
                            </CardFooter>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            <Button
                variant="default"
                size="lg"
                className="fixed bottom-4 right-4 md:right-8 rounded-full shadow-2xl w-16 h-16"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
            </Button>
        </>
    );
}
