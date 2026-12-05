"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

const LeadContext = createContext(null);

export function LeadProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState("popup");

  const openLead = useCallback((nextSource = "manual") => {
    setSource(nextSource);
    setIsOpen(true);
  }, []);

  const closeLead = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({ isOpen, source, openLead, closeLead }),
    [isOpen, source, openLead, closeLead],
  );

  return <LeadContext.Provider value={value}>{children}</LeadContext.Provider>;
}

export function useLead() {
  const ctx = useContext(LeadContext);
  if (!ctx) {
    throw new Error("useLead must be used within LeadProvider");
  }
  return ctx;
}
