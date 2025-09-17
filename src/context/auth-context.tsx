"use client";

import React,
{
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { User as FirebaseUser, onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { User } from "@/lib/types";
import { users } from "@/lib/data"; // We'll use this for mock data for now

type AuthContextType = {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (authUser) => {
      setFirebaseUser(authUser);
      if (authUser) {
        // In a real app, you would fetch user data from your database
        // For now, we'll find a mock user or create a new one
        const existingUser = users.find(u => u.id === authUser.uid);
        if (existingUser) {
          setUser(existingUser)
        } else {
          const newUser: User = {
            id: authUser.uid,
            name: authUser.displayName || "New User",
            avatarUrl: authUser.photoURL || `https://picsum.photos/seed/${authUser.uid}/100/100`,
            rating: 0,
            reviewsCount: 0,
            isVerified: false,
          };
          users.push(newUser); // Add to mock data for this session
          setUser(newUser);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, firebaseUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
