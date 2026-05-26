"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [error, setError] = useState<string | null>(null);

  const signInWithProvider = async (provider: "google" | "apple") => {
    setLoading(true);
    await supabase.auth.signInWithOAuth({ provider });
  };

  const handleEmailAuth = async () => {
    setLoading(true);
    setError(null);

    const action =
      mode === "login"
        ? supabase.auth.signInWithPassword({ email, password })
        : supabase.auth.signUp({ email, password });

    const { error } = await action;

    setLoading(false);

    if (error) setError(error.message);
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>

        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>Orion CV</h1>
          <p style={styles.subtitle}>
            AI Career Operating System
          </p>
        </div>

        {/* Toggle */}
        <div style={styles.toggle}>
          <button
            onClick={() => setMode("login")}
            style={{
              ...styles.toggleBtn,
              opacity: mode === "login" ? 1 : 0.5,
            }}
          >
            Login
          </button>

          <button
            onClick={() => setMode("signup")}
            style={{
              ...styles.toggleBtn,
              opacity: mode === "signup" ? 1 : 0.5,
            }}
          >
            Sign Up
          </button>
        </div>

        {/* Inputs */}
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        {/* Error */}
        {error && <p style={styles.error}>{error}</p>}

        {/* Primary Button */}
        <button onClick={handleEmailAuth} style={styles.primaryBtn}>
          {loading
            ? "Loading..."
            : mode === "login"
            ? "Sign In"
            : "Create Account"}
        </button>

        {/* Divider */}
        <div style={styles.divider}>OR</div>

        {/* OAuth */}
        <button
          onClick={() => signInWithProvider("google")}
          style={styles.googleBtn}
        >
          Continue with Google
        </button>

        <button
          onClick={() => signInWithProvider("apple")}
          style={styles.appleBtn}
        >
          Continue with Apple
        </button>
      </div>
    </div>
  );
}

const styles: any = {
  wrapper: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0a0f1c",
    fontFamily: "Arial",
    color: "white",
  },

  card: {
    width: 420,
    padding: 28,
    borderRadius: 16,
    background: "#111a2e",
    border: "1px solid #1f2a44",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },

  header: {
    textAlign: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
  },

  subtitle: {
    opacity: 0.6,
    fontSize: 13,
  },

  toggle: {
    display: "flex",
    gap: 8,
    marginBottom: 6,
  },

  toggleBtn: {
    flex: 1,
    padding: 10,
    background: "#0f172a",
    border: "1px solid #334155",
    color: "white",
    borderRadius: 8,
    cursor: "pointer",
  },

  input: {
    padding: 12,
    borderRadius: 10,
    border: "1px solid #334155",
    background: "#0f172a",
    color: "white",
  },

  primaryBtn: {
    padding: 12,
    background: "#3b82f6",
    border: "none",
    borderRadius: 10,
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },

  divider: {
    textAlign: "center",
    opacity: 0.5,
    fontSize: 12,
    margin: "4px 0",
  },

  googleBtn: {
    padding: 12,
    background: "white",
    color: "black",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: "bold",
  },

  appleBtn: {
    padding: 12,
    background: "black",
    color: "white",
    border: "1px solid #333",
    borderRadius: 10,
    cursor: "pointer",
  },

  error: {
    color: "#ff4d4d",
    fontSize: 12,
  },
};
