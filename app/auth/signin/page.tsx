import { AuthForm } from "@/components/auth/auth-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your CineVault account",
};

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24">
      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-mauve/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sage/5 rounded-full blur-3xl" />
      </div>

      <AuthForm mode="signin" />
    </div>
  );
}
