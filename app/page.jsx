"use client";
import { useEffect } from "react";
import { initializeWorkReady } from "../lib/ledger";
export default function Home() {
  useEffect(() => initializeWorkReady(), []);
  return <div id="app" className="min-h-screen" />;
}
