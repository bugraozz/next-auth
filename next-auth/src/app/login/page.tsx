"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";


export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleLogin = async (provider: string) => {
    setLoading(true);
    await signIn(provider);
    setLoading(false);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-blue-100 to-pink-100 overflow-hidden">
      {/* Decorative background icon */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 z-0">
        <svg width="400" height="400" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="20" fill="#6366f1"/><path d="M24 9.5c3.54 0 6.7 1.22 9.19 3.23l6.85-6.85C35.64 2.36 30.13 0 24 0 14.82 0 6.73 5.8 2.69 14.09l7.99 6.21C12.13 13.99 17.57 9.5 24 9.5z" fill="#818cf8"/></svg>
      </div>
      <div className="relative z-10 bg-white/90 shadow-2xl rounded-3xl p-10 w-full max-w-md border border-indigo-100 backdrop-blur-md">
        <div className="flex flex-col items-center mb-8">
          <svg width="48" height="48" fill="none" className="mb-4"><circle cx="24" cy="24" r="24" fill="#6366f1"/><path d="M24 9.5c3.54 0 6.7 1.22 9.19 3.23l6.85-6.85C35.64 2.36 30.13 0 24 0 14.82 0 6.73 5.8 2.69 14.09l7.99 6.21C12.13 13.99 17.57 9.5 24 9.5z" fill="#818cf8"/></svg>
          <h1 className="text-3xl font-extrabold mb-2 text-indigo-700 tracking-tight">Welcome!</h1>
          <p className="text-center text-gray-500">Sign in to your account and explore the admin panel.</p>
        </div>
        <button
          onClick={() => handleLogin("auth0")}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-bold py-2.5 px-4 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          disabled={loading}
        >
          <svg width="22" height="22" fill="currentColor" className="mr-2"><circle cx="11" cy="11" r="11" fill="#eb5424"/></svg>
          Sign in with Auth0
        </button>
        <button
          onClick={() => handleLogin("google")}
          className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 font-bold py-2.5 px-4 rounded-lg shadow transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-300"
          disabled={loading}
        >
          <svg width="22" height="22" viewBox="0 0 48 48"><g><path fill="#4285F4" d="M24 9.5c3.54 0 6.7 1.22 9.19 3.23l6.85-6.85C35.64 2.36 30.13 0 24 0 14.82 0 6.73 5.8 2.69 14.09l7.99 6.21C12.13 13.99 17.57 9.5 24 9.5z"/><path fill="#34A853" d="M46.1 24.55c0-1.64-.15-3.22-.42-4.74H24v9.01h12.42c-.54 2.9-2.18 5.36-4.65 7.01l7.19 5.6C43.93 37.13 46.1 31.36 46.1 24.55z"/><path fill="#FBBC05" d="M10.68 28.3c-1.13-3.36-1.13-6.94 0-10.3l-7.99-6.21C.86 16.13 0 19.97 0 24c0 4.03.86 7.87 2.69 12.21l7.99-6.21z"/><path fill="#EA4335" d="M24 48c6.13 0 11.64-2.03 15.84-5.53l-7.19-5.6c-2.01 1.35-4.59 2.13-8.65 2.13-6.43 0-11.87-4.49-13.32-10.5l-7.99 6.21C6.73 42.2 14.82 48 24 48z"/><path fill="none" d="M0 0h48v48H0z"/></g></svg>
          Sign in with Google
        </button>
        <div className="mt-8 text-xs text-gray-400 text-center">© {new Date().getFullYear()} next-auth demo</div>
      </div>
    </div>
  );
}
