"use client";

import { useEffect, useState } from "react";
import { listen } from "@/lib/browser";

/** Short notice at the bottom of the screen. Show one with send("smec:toast", "text"). */
export function Toast() {
  const [message, setMessage] = useState("");
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const stop = listen("smec:toast", (text) => {
      setMessage(text);
      setShown(true);
      clearTimeout(timer);
      timer = setTimeout(() => setShown(false), 4000);
    });
    return () => {
      stop();
      clearTimeout(timer);
    };
  }, []);

  return <div className={`toast${shown ? " is-shown" : ""}`} role="status" aria-live="polite">{message}</div>;
}
