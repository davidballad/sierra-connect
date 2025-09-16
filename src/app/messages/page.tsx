import ChatInterface from "@/components/chat-interface";
import { conversations, users } from "@/lib/data";

export default function MessagesPage() {
  // For this mock, we assume the current user is 'Ana Garcia' (id: 2)
  const currentUser = users.find(u => u.id === '2');
  if (!currentUser) return <div>User not found</div>;

  return (
    <div className="container h-[calc(100vh-4rem)] py-6">
      <ChatInterface 
        conversations={conversations} 
        currentUser={currentUser}
      />
    </div>
  );
}
