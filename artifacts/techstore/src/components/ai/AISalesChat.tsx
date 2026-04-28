import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, User, Bot, Loader2, ExternalLink, Quote, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { apiFetch } from '@/lib/api';
import { cn } from '@/lib/utils';
import { Link } from 'wouter';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  suggestedActions?: { label: string; action: string }[];
  recommendedProducts?: any[];
}

export const AISalesChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi! I'm your TechStore AI assistant. How can I help you find the perfect product today?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response: any = await apiFetch('/ai/chat', {
        method: 'POST',
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({ role: m.role, content: m.content })),
        }),
      });

      setMessages((prev) => [...prev, {
        role: 'assistant',
        content: response.content,
        suggestedActions: response.suggestedActions,
        recommendedProducts: response.recommendedProducts,
      }]);
    } catch (error) {
      setMessages((prev) => [...prev, {
        role: 'assistant',
        content: "I'm sorry, I've encountered an error. Please try again later.",
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAction = (action: string) => {
    if (action === 'get_quote') {
       // Navigate to or open quote form logic (handled in next tasks)
       window.location.href = `${import.meta.env.BASE_URL}admin/quotations`;
    } else if (action === 'whatsapp') {
       window.open('https://wa.me/1234567890', '_blank');
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <Card className="w-[380px] h-[500px] flex flex-col shadow-2xl border-accent/20 animate-in slide-in-from-bottom-4 duration-300">
          <CardHeader className="p-4 border-b bg-accent/5 flex flex-row items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              TechStore AI Concierge
            </CardTitle>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="flex-grow p-0 overflow-hidden">
            <ScrollArea className="h-full p-4" ref={scrollRef}>
              <div className="flex flex-col gap-4">
                {messages.map((message, i) => (
                  <div key={i} className={cn("flex gap-3", message.role === 'user' ? "flex-row-reverse" : "flex-row")}>
                    <Avatar className="h-8 w-8 border">
                      <AvatarFallback className={message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-emerald-500/10 text-emerald-500"}>
                        {message.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-2 max-w-[80%]">
                      <div className={cn(
                        "p-3 rounded-2xl text-sm leading-relaxed",
                        message.role === 'user' 
                          ? "bg-primary text-primary-foreground rounded-tr-none" 
                          : "bg-muted rounded-tl-none border"
                      )}>
                        {message.content}
                      </div>

                      {message.recommendedProducts && message.recommendedProducts.length > 0 && (
                        <div className="flex flex-col gap-2 mt-2">
                           <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground px-1">Recommended for you</span>
                           <div className="grid grid-cols-1 gap-2">
                              {message.recommendedProducts.map((p: any) => (
                                <Link key={p.id} href={`/products/${p.id}`}>
                                  <div className="flex items-center gap-3 p-2 rounded-lg border bg-card hover:border-emerald-500/50 transition-colors cursor-pointer">
                                     <img src={p.imageUrl || 'https://via.placeholder.com/50x50'} alt={p.name} className="w-10 h-10 object-cover rounded" />
                                     <div className="flex-grow min-w-0">
                                        <div className="text-xs font-semibold truncate">{p.name}</div>
                                        <div className="text-[10px] text-emerald-500 font-bold">${p.price}</div>
                                     </div>
                                     <ExternalLink className="h-3 w-3 text-muted-foreground" />
                                  </div>
                                </Link>
                              ))}
                           </div>
                        </div>
                      )}

                      {message.suggestedActions && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {message.suggestedActions.map((action, j) => (
                            <Button 
                              key={j} 
                              variant="outline" 
                              size="sm" 
                              className="text-[10px] h-7 px-3 bg-accent/5 hover:bg-accent/10 border-accent/20"
                              onClick={() => handleAction(action.action)}
                            >
                              {action.action === 'whatsapp' && <MessageCircle className="h-3 w-3 mr-1 text-emerald-500" />}
                              {action.action === 'get_quote' && <Quote className="h-3 w-3 mr-1 text-blue-500" />}
                              {action.label}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3">
                    <Avatar className="h-8 w-8 border">
                      <AvatarFallback className="bg-emerald-500/10 text-emerald-500">
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-muted p-3 rounded-2xl rounded-tl-none border">
                      <Loader2 className="h-4 w-4 animate-spin text-emerald-500" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>

          <CardFooter className="p-3 border-t">
            <form 
              className="flex w-full items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
            >
              <Input
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-grow"
              />
              <Button type="submit" size="icon" disabled={!input.trim() || isLoading} className="bg-emerald-600 hover:bg-emerald-700">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardFooter>
        </Card>
      ) : (
        <Button 
          size="icon" 
          className="h-14 w-14 rounded-full shadow-xl bg-emerald-600 hover:bg-emerald-700 hover:scale-110 transition-all duration-300"
          onClick={() => setIsOpen(true)}
        >
          <MessageSquare className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
};
