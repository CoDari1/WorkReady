"use client";
import { useEffect } from "react";
import { initializeLedger } from "../lib/ledger";
export default function Home() {
  useEffect(() => initializeLedger(), []);
  return <div id="app" className="min-h-screen" />;
}
