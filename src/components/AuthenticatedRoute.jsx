"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthenticatedRoute({ children }) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Ensure the code runs only in the browser
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("authToken"); // Replace "authToken" with your actual key
      if (!token) {
        router.push("/"); // Redirect to login if no token
      } else {
        setIsAuthenticated(true); // Set authenticated if token exists
      }
    }
  }, [router]);

  if (!isAuthenticated) {
    // Show a fallback (e.g., a loader) or null while checking authentication
    return null;
  }

  return children;
}
