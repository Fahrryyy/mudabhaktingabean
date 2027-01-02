"use client";

import { useEffect, useState } from "react";
import { testSupabaseBrowserConnection } from "@/lib/supabase/browser";

export default function SupabaseConnectionTestPage() {
  const [message, setMessage] = useState("Checking Supabase connection...");

  useEffect(() => {
    let active = true;

    testSupabaseBrowserConnection()
      .then(() => {
        if (active) setMessage("Supabase connection succeeded.");
      })
      .catch((error: unknown) => {
        if (!active) return;
        setMessage(error instanceof Error ? error.message : "Supabase connection failed: Unknown connection error.");
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <h1>Temporary Supabase connection test</h1>
      <p>{message}</p>
    </main>
  );
}
