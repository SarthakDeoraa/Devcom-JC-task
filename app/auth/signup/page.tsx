import { AuthForm } from "@/components/auth/auth-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your CineVault account and join the cinephile community",
};

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24">
      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-rose/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-mauve/5 rounded-full blur-3xl" />
      </div>

      <AuthForm mode="signup" />
    </div>
  );
}
