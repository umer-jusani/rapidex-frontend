"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function UnAuthenticatedRoute({ children }) {
  const router = useRouter();
  const [isUnauthenticated, setIsUnauthenticated] = useState(false);

  useEffect(() => {
    // Ensure this code runs only on the client side
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("authToken"); // Replace "authToken" with your actual key
      if (token) {
        router.push("/dashboard"); // Redirect to /tracking if token exists
      } else {
        setIsUnauthenticated(true); // Allow rendering of children
      }
    }
  }, [router]);

  if (!isUnauthenticated) {
    // Show nothing or a loader until the authentication status is resolved
    return null;
  }

  return children;
}
