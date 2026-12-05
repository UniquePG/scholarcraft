"use client";

import { LeadProvider } from "@/context/LeadContext";

export default function Providers({ children }) {
  return <LeadProvider>{children}</LeadProvider>;
}
