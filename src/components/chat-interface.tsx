"use client";

import { useState, useEffect } from "react";
import { Send, Bot, Languages, ShieldAlert } from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Conversation, Message } from "@/lib/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { translateAndSanitizeMessages } from "@/ai/flows/translate-and-sanitize-messages";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/auth-context";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import Link from "next/link";
import { conversations as mockConversations } from "@/lib/data";

export default function ChatInterface() {
  const { user, loading } = useAuth();
  const [conversations, setConversations] =
    useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(null);
  const [newMessage, setNewMessage] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("English");
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
       // In a real app, you would fetch conversations for the current user.
       // For now, we'll use the mock data.
       setConversations(mockConversations);
       setActiveConversationId(mockConversations[0]?.id ?? null);
    }
  }, [user]);

  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId
  );

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversation || !user) return;

    setIsSending(true);

    const originalMessage: Message = {
      id: crypto.randomUUID(),
      senderId: user.id,
      text: newMessage,
      timestamp: new Date().toISOString(),
      isOwn: true,
    };
    
    // Optimistically update UI
    const updatedConversations = conversations.map((convo) => {
      if (convo.id === activeConversation.id) {
        return { ...convo, messages: [...convo.messages, originalMessage] };
      }
      return convo;
    });
    setConversations(updatedConversations);
    setNewMessage("");

    try {
      const { translatedText } = await translateAndSanitizeMessages({
        text: newMessage,
        targetLanguage,
      });

      const translatedMessage: Message = {
        id: crypto.randomUUID(),
        senderId: 'ai', // Special sender ID for AI messages
        text: translatedText,
        timestamp: new Date().toISOString(),
      };

      const finalConversations = updatedConversations.map((convo) => {
        if (convo.id === activeConversation.id) {
            // Replace optimistic update with final data
            const otherMessages = convo.messages.filter(m => m.id !== originalMessage.id);
            return { ...convo, messages: [...otherMessages, originalMessage, translatedMessage] };
        }
        return convo;
      });
      setConversations(finalConversations);

    } catch (error) {
      console.error("Translation error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to translate and send the message.",
      });
      // Revert optimistic update on error
      setConversations(conversations);
    } finally {
      setIsSending(false);
    }
  };
  
  if (loading) {
    return <div className="container flex items-center justify-center py-12">Loading...</div>;
  }

  if (!user) {
    return (
       <div className="container h-[calc(100vh-4rem)] py-6 flex items-center justify-center">
        <Alert variant="destructive" className="max-w-md">
            <ShieldAlert className="h-4 w-4" />
            <AlertTitle>Authentication Required</AlertTitle>
            <AlertDescription>
            You must be signed in to view your messages.
            <Button asChild className="mt-4 w-full">
                <Link href="/signin">Sign In</Link>
            </Button>
            </AlertDescription>
        </Alert>
       </div>
    );
  }

  return (
    <Card className="h-full grid grid-cols-1 md:grid-cols-[300px_1fr] overflow-hidden">
      <div className="flex flex-col border-r">
        <CardHeader className="p-4">
          <CardTitle>Messages</CardTitle>
        </CardHeader>
        <ScrollArea>
          <div className="flex flex-col">
            {conversations.map((convo) => (
              <button
                key={convo.id}
                onClick={() => setActiveConversationId(convo.id)}
                className={cn(
                  "flex items-center gap-3 p-4 text-left transition-colors hover:bg-accent",
                  activeConversationId === convo.id && "bg-muted"
                )}
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage src={convo.participant.avatarUrl} data-ai-hint="person portrait" />
                  <AvatarFallback>
                    {convo.participant.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <p className="font-semibold truncate">
                    {convo.participant.name}
                  </p>
                  <p className="text-sm text-muted-foreground truncate">
                    {convo.messages[convo.messages.length -1]?.text ?? 'No messages yet'}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="flex flex-col h-full">
        {activeConversation ? (
          <>
            <div className="flex items-center gap-3 p-4 border-b">
              <Avatar>
                <AvatarImage src={activeConversation.participant.avatarUrl} data-ai-hint="person portrait" />
                <AvatarFallback>
                  {activeConversation.participant.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <h3 className="font-semibold text-lg">
                {activeConversation.participant.name}
              </h3>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {activeConversation.messages.map((msg, index) => {
                    const isOwn = msg.senderId === user.id;
                    const isAi = msg.senderId === 'ai';
                    return (
                        <div key={index}>
                            <div
                                className={cn(
                                "flex items-end gap-2",
                                isOwn ? "justify-end" : "justify-start"
                                )}
                            >
                                <div
                                className={cn(
                                    "max-w-xs md:max-w-md lg:max-w-lg rounded-lg p-3 text-sm",
                                    isOwn ? "bg-primary text-primary-foreground" : "bg-muted"
                                )}
                                >
                                <p>{msg.text}</p>
                                </div>
                            </div>
                             <p className={cn("text-xs text-muted-foreground mt-1", isOwn ? "text-right" : "text-left")}>
                                {formatDistanceToNow(new Date(msg.timestamp), { addSuffix: true })}
                            </p>
                            {isAi && (
                                <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                    <Bot className="w-3 h-3"/>
                                    <span>Translated to {targetLanguage} & Sanityzed by AI</span>
                                </div>
                            )}
                        </div>
                    )
                })}
              </div>
            </ScrollArea>

            <div className="p-4 border-t bg-background">
              <form onSubmit={handleSendMessage} className="space-y-3">
                <Textarea
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="min-h-[80px]"
                  disabled={isSending}
                />
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Languages className="w-5 h-5 text-muted-foreground" />
                    <Select
                      value={targetLanguage}
                      onValueChange={setTargetLanguage}
                      disabled={isSending}
                    >
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Translate to..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Spanish">Español</SelectItem>
                        <SelectItem value="French">Français</SelectItem>
                        <SelectItem value="German">Deutsch</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" disabled={!newMessage.trim() || isSending}>
                    <Send className="mr-2 h-4 w-4" />
                    {isSending ? "Sending..." : "Send"}
                  </Button>
                </div>
              </form>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-muted-foreground">
              Select a conversation to start chatting.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
