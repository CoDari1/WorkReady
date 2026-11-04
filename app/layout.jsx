import "./globals.css";
export const metadata = { title: "LedgerAI – Learn Responsible AI for Accounting", description: "Learn responsible AI for accounting through lessons and quizzes." };
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }) {
 return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
