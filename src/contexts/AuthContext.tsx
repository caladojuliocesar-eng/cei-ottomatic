"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User } from "firebase/auth";
import { UserProfile } from "@/types";
import { onAuthChange, resolveUserProfile, signOut } from "@/lib/auth";

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  logout: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe = () => {};
    try {
      unsubscribe = onAuthChange(async (firebaseUser) => {
        try {
          setUser(firebaseUser);
          if (firebaseUser) {
            const p = await resolveUserProfile(firebaseUser);
            setProfile(p);
          } else {
            setProfile(null);
          }
        } catch (error) {
          console.error("Auth context error:", error);
          setProfile(null);
        } finally {
          setLoading(false);
        }
      });
    } catch (e) {
      console.warn("Auth Context listener skipped (Firebase not active):", e);
      setLoading(false);
    }

    return () => {
      try {
        unsubscribe();
      } catch (e) {}
    };
  }, []);

  const logout = async () => {
    await signOut();
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
