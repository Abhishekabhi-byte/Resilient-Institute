"use client";

import { usePathname } from "next/navigation";
import Footer from "./components/footer";

export default function ConditionalFooter() {
  const pathname = usePathname();
  
  // Hide footer on Signup page
  const hideFooter = pathname?.toLowerCase() === "/signup" || pathname?.toLowerCase() === "/apply_now";

  if (hideFooter) return null;

  return <Footer />;
}