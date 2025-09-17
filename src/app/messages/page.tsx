"use client";

import ChatInterface from "@/components/chat-interface";
import { useAuth } from "@/context/auth-context";

export default function MessagesPage() {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="container flex items-center justify-center py-12">Loading...</div>;
  }

  // The ChatInterface component now handles the logic for unauthenticated users
  return (
    <div className="container h-[calc(100vh-4rem)] py-6">
      <ChatInterface />
    </div>
  );
}
