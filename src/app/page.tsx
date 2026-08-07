"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { signOut } from "@/lib/auth";

export default function RootPage() {
  const { user, loading, profile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/login");
      } else if (profile) {
        if (profile.role === "admin") {
          router.push("/admin");
        } else if (profile.role === "professor") {
          router.push("/professor/dashboard");
        } else {
          router.push("/pais/agenda");
        }
      } else if (user) {
        // Authenticated but profile is still null - give it a second or show error
        console.log("Waiting for profile...");
        // Se após 5 segundos não carregar, aí sim damos o erro
        const timer = setTimeout(() => {
          if (!profile) {
            console.error("Timeout loading profile.");
            signOut().then(() => {
              router.push("/login?error=no_profile");
            });
          }
        }, 5000);
        return () => clearTimeout(timer);
      }
    }
  }, [user, loading, profile, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
      <div className="flex flex-col items-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0284C7]"></div>
        <p className="text-[#0284C7] font-semibold text-sm animate-pulse">Carregando UNAS Agenda...</p>
      </div>
    </div>
  );
}
