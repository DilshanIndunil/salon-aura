"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

export interface BookingPrefill {
  service?: string;
  branch?: string;
  note?: string;
}

interface AppContextValue {
  bookingOpen: boolean;
  bookingPrefill: BookingPrefill;
  openBooking: (prefill?: BookingPrefill) => void;
  closeBooking: () => void;
  filmOpen: boolean;
  openFilm: () => void;
  closeFilm: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});
  const [filmOpen, setFilmOpen] = useState(false);

  const openBooking = useCallback((prefill: BookingPrefill = {}) => {
    setBookingPrefill(prefill);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  const openFilm = useCallback(() => setFilmOpen(true), []);
  const closeFilm = useCallback(() => setFilmOpen(false), []);

  return (
    <AppContext.Provider
      value={{
        bookingOpen,
        bookingPrefill,
        openBooking,
        closeBooking,
        filmOpen,
        openFilm,
        closeFilm,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppModal() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppModal must be used inside AppProvider");
  }
  return ctx;
}
