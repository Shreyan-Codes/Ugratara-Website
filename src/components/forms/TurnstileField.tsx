"use client";

import { useEffect, useRef, useState } from "react";

const SCRIPT_ID = "cloudflare-turnstile-script";
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface TurnstileOptions {
  sitekey: string;
  action: string;
  theme: "auto" | "light" | "dark";
  size: "normal" | "flexible" | "compact";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": (errorCode?: string) => boolean | void;
}

interface TurnstileApi {
  render(container: HTMLElement, options: TurnstileOptions): string;
  reset(widgetId: string): void;
  remove(widgetId: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let loader: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (loader) return loader;

  loader = new Promise<TurnstileApi>((resolve, reject) => {
    const finish = () => {
      if (window.turnstile) {
        resolve(window.turnstile);
      } else {
        loader = null;
        reject(new Error("Turnstile loaded without exposing its client API."));
      }
    };

    const fail = () => {
      loader = null;
      reject(new Error("Turnstile could not be loaded."));
    };

    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", finish, { once: true });
      existing.addEventListener("error", fail, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.addEventListener("load", finish, { once: true });
    script.addEventListener("error", fail, { once: true });
    document.head.appendChild(script);
  });

  return loader;
}

export const turnstileClientEnabled = Boolean(
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
);

export function TurnstileField({
  action,
  onTokenChange,
  resetSignal,
}: {
  action: string;
  onTokenChange: (token: string | null) => void;
  resetSignal: number;
}) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const containerRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<TurnstileApi | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "verified" | "error">("loading");

  useEffect(() => {
    if (!siteKey) return;

    let active = true;
    loadTurnstile()
      .then((api) => {
        if (!active || !containerRef.current || widgetIdRef.current) return;
        apiRef.current = api;
        widgetIdRef.current = api.render(containerRef.current, {
          sitekey: siteKey,
          action,
          theme: "auto",
          size: "flexible",
          callback: (token) => {
            if (!active) return;
            onTokenChange(token);
            setStatus("verified");
          },
          "expired-callback": () => {
            if (!active) return;
            onTokenChange(null);
            setStatus("ready");
          },
          "error-callback": (errorCode) => {
            if (!active) return true;
            console.warn("[turnstile] Verification error", { errorCode });
            onTokenChange(null);
            setStatus("error");
            // Tell Turnstile the application handled the error state.
            return true;
          },
        });
        setStatus("ready");
      })
      .catch((error) => {
        if (!active) return;
        console.error("[turnstile] Widget unavailable", error);
        onTokenChange(null);
        setStatus("error");
      });

    return () => {
      active = false;
      const api = apiRef.current;
      const widgetId = widgetIdRef.current;
      if (api && widgetId) api.remove(widgetId);
      apiRef.current = null;
      widgetIdRef.current = null;
    };
  }, [action, onTokenChange, siteKey]);

  useEffect(() => {
    if (resetSignal === 0) return;
    const api = apiRef.current;
    const widgetId = widgetIdRef.current;
    if (!api || !widgetId) return;
    api.reset(widgetId);
    onTokenChange(null);
    setStatus("ready");
  }, [onTokenChange, resetSignal]);

  if (!siteKey) return null;

  return (
    <div className="border-t border-iron pt-6">
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-mist">
        Security verification <span className="text-copper">*</span>
      </p>
      <div ref={containerRef} className="mt-3 min-h-[65px] max-w-full" />
      <p
        role={status === "error" ? "alert" : "status"}
        className={
          status === "error"
            ? "mt-2 text-xs text-[var(--color-danger)]"
            : "mt-2 text-xs text-concrete"
        }
      >
        {status === "loading" && "Loading verification…"}
        {status === "ready" && "Complete the verification before sending."}
        {status === "verified" && "Verification complete."}
        {status === "error" && "Verification is unavailable. Reload the page before trying again."}
      </p>
    </div>
  );
}
