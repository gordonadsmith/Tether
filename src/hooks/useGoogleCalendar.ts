import { useState, useCallback, useEffect, useRef } from "react";
import type { CalendarEvent } from "../types";

/*
  Google Calendar integration using Google Identity Services (GIS)
  for the OAuth token and a direct REST call to Calendar API v3.

  The access token is persisted to localStorage so calendar data
  survives page refreshes. On load, if a saved token exists, events
  are automatically fetched. If the token has expired (401), it's
  cleared and the user is prompted to reconnect.

  Requires:
  - VITE_GOOGLE_CLIENT_ID in your .env file
  - Google Identity Services script in index.html
  - Calendar API enabled in Google Cloud Console
*/

// GIS types (loaded via <script> in index.html)
declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (resp: { access_token?: string; error?: string }) => void;
          }) => { requestAccessToken: () => void };
        };
      };
    };
  }
}

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;
const SCOPES = "https://www.googleapis.com/auth/calendar.readonly";
const TOKEN_KEY = "tether:gcalToken";

function loadToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

function saveToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Storage unavailable
  }
}

export function useGoogleCalendar() {
  const [events, setEvents]       = useState<CalendarEvent[]>([]);
  const [allDay, setAllDay]       = useState<CalendarEvent[]>([]);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState<string | null>(null);
  const [available, setAvailable] = useState(false);
  const tokenRef = useRef<string | null>(loadToken());

  // ── Check for GIS script readiness ──
  useEffect(() => {
    if (!CLIENT_ID) return;

    if (window.google?.accounts?.oauth2) {
      setAvailable(true);
      return;
    }

    let attempts = 0;
    const interval = window.setInterval(() => {
      attempts++;
      if (window.google?.accounts?.oauth2) {
        setAvailable(true);
        clearInterval(interval);
      } else if (attempts > 50) {
        clearInterval(interval);
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  // ── Fetch today's events from the Calendar API ──
  const fetchEvents = useCallback(async (token: string) => {
    setLoading(true);
    setError(null);
    try {
      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

      const params = new URLSearchParams({
        timeMin: startOfDay.toISOString(),
        timeMax: endOfDay.toISOString(),
        singleEvents: "true",
        orderBy: "startTime",
        maxResults: "50",
      });

      const res = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/primary/events?${params}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (!res.ok) {
        if (res.status === 401) {
          // Token expired — clear it and prompt reconnection
          tokenRef.current = null;
          saveToken(null);
          setConnected(false);
          throw new Error("Session expired — please reconnect");
        }
        throw new Error(`Calendar API error: ${res.status}`);
      }

      const data = await res.json();
      const items: any[] = data.items || [];

      const timed: CalendarEvent[] = [];
      const allDayList: CalendarEvent[] = [];

      for (const item of items) {
        if (!item.start) continue;

        if (item.start.date) {
          allDayList.push({
            id: item.id,
            title: item.summary || "(No title)",
            startHour: 0, startMin: 0, durationMin: 0,
            isAllDay: true,
            color: item.colorId ? getEventColor(item.colorId) : undefined,
          });
          continue;
        }

        const start = new Date(item.start.dateTime);
        const end = new Date(item.end?.dateTime || item.start.dateTime);
        const durMin = Math.max(15, Math.round((end.getTime() - start.getTime()) / 60000));

        timed.push({
          id: item.id,
          title: item.summary || "(No title)",
          startHour: start.getHours(),
          startMin: start.getMinutes(),
          durationMin: durMin,
          isAllDay: false,
          color: item.colorId ? getEventColor(item.colorId) : undefined,
        });
      }

      setEvents(timed);
      setAllDay(allDayList);
      setConnected(true);
    } catch (err: any) {
      setError(err.message || "Failed to fetch events");
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Auto-reconnect: if we have a saved token, fetch events on mount ──
  const hasAttemptedReconnect = useRef(false);
  useEffect(() => {
    if (hasAttemptedReconnect.current) return;
    hasAttemptedReconnect.current = true;

    const savedToken = loadToken();
    if (savedToken) {
      tokenRef.current = savedToken;
      fetchEvents(savedToken);
    }
  }, [fetchEvents]);

  // ── Trigger OAuth sign-in flow ──
  const connect = useCallback(() => {
    if (!window.google?.accounts?.oauth2 || !CLIENT_ID) {
      setError("Google API not loaded. Check your Client ID and script tag.");
      return;
    }

    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID,
      scope: SCOPES,
      callback: (resp) => {
        if (resp.error || !resp.access_token) {
          setError("Sign-in cancelled or failed");
          return;
        }
        tokenRef.current = resp.access_token;
        saveToken(resp.access_token);
        setConnected(true);
        setError(null);
        fetchEvents(resp.access_token);
      },
    });

    client.requestAccessToken();
  }, [fetchEvents]);

  // ── Disconnect / clear state ──
  const disconnect = useCallback(() => {
    tokenRef.current = null;
    saveToken(null);
    setConnected(false);
    setEvents([]);
    setAllDay([]);
    setError(null);
  }, []);

  // ── Refresh events (reuse existing token) ──
  const refresh = useCallback(() => {
    if (tokenRef.current) {
      fetchEvents(tokenRef.current);
    }
  }, [fetchEvents]);

  return {
    events,
    allDayEvents: allDay,
    connected,
    loading,
    error,
    available,
    missingConfig: !CLIENT_ID,
    connect,
    disconnect,
    refresh,
  };
}

/** Map Google Calendar colorId to a hex color */
function getEventColor(colorId: string): string {
  const colors: Record<string, string> = {
    "1":  "#7986CB", // Lavender
    "2":  "#33B679", // Sage
    "3":  "#8E24AA", // Grape
    "4":  "#E67C73", // Flamingo
    "5":  "#F6BF26", // Banana
    "6":  "#F4511E", // Tangerine
    "7":  "#039BE5", // Peacock
    "8":  "#616161", // Graphite
    "9":  "#3F51B5", // Blueberry
    "10": "#0B8043", // Basil
    "11": "#D50000", // Tomato
  };
  return colors[colorId] || "#039BE5";
}
