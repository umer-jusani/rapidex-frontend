"use client";

import { useRouter } from 'next/navigation'; // Use next/navigation for Next.js 13+
import { useEffect } from 'react';

const withAuth = (WrappedComponent) => {
  const ComponentWithAuth = (props) => {
    const router = useRouter();
    const isLoggedIn = typeof window !== 'undefined' && !!localStorage.getItem('authToken');

    useEffect(() => {
      if (!isLoggedIn) {
        router.push('/'); // Redirect if not logged in
      }
    }, [isLoggedIn]);

    if (!isLoggedIn) {
      return null; // Optionally show a loading spinner while redirecting
    }

    return <WrappedComponent {...props} />;
  };

  ComponentWithAuth.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return ComponentWithAuth;
};

export default withAuth;