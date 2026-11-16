import "./globals.css";
export const metadata = { 
  title: "WorkReady AI – Responsible AI Training Across Industries", 
  description: "Learn responsible generative AI practices, prompt engineering, verification, privacy, and ethics across Accounting, Healthcare, Legal, Software, Marketing, HR, and Education." 
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }) {
 return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
