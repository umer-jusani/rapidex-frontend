"use client";

import AuthenticatedRoute from "@/components/AuthenticatedRoute";
import Sidebar from "@/components/Sidebar/sidebar";
import { usePathname, useRouter } from "next/navigation"; // Import useRouter
import { useState, useEffect } from "react";
import { authUserApiCall } from "./api/auth/auth";
import { UserPermissionsContext } from "@/context/UserPermissionsContext";
import { ToastProvider } from "@/context/ToastContext";
import { Provider, useDispatch } from 'react-redux';
import { store } from '@/store/store';
import { ThemeProvider } from "@mui/material";
import theme from "@/shared/hoc/theme/theme";
import { Stack } from "@mui/material";
import Header from "@/components/UI/Header/Header";
import { Container } from "@mui/material";

// Inner component that can use Redux hooks
function AuthLayoutContent({ children }) {
  const [userPermissions, setUserPermissions] = useState([]);
  const [user, setUser] = useState([]);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter(); // Initialize useRouter
  const pathname = usePathname();
  const dispatch = useDispatch();

  const arePermissionsEqual = (arr1, arr2) => {
    if (!arr1 || !arr2 || !arr1.length || !arr2.length) {
      return false;
    }
    if (arr1.length !== arr2.length) return false;
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] !== arr2[i]) return false;
    }
    return true;
  };

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const fetchPermissions = async () => {
      const response = await authUserApiCall();
      if (!response?.data?.email_verified_at) {
        localStorage.removeItem("authToken");
        router.push("./");
        return;
      }
      const permissions = response?.data?.roles[0]?.permissions.map(
        (perm) => perm.name
      );
      setUser(response.data);
      // Dispatch user data to Redux store
      dispatch({ type: 'generalSlice/setUser', payload: response.data });
      if (!arePermissionsEqual(userPermissions, permissions)) {
        setUserPermissions(permissions);
      }
    };
    fetchPermissions();
  }, [pathname, dispatch, isClient]);

  if (pathname === "/") {
    return <>{children}</>;
  }

  // Prevent hydration mismatch by not rendering until client-side
  if (!isClient) {
    return <div style={{ visibility: 'hidden' }}>{children}</div>;
  }

  return (
    <AuthenticatedRoute>
      <ToastProvider>
        <UserPermissionsContext.Provider value={{ user, userPermissions }}>
          <>
            <Sidebar user={user} userPermissions={userPermissions} />
            <Stack
              sx={{
                width: { md: '100%', lg: '100%' },

                // ml: { md: '220px', lg: '260px' },
              }}
            >
              <Header title={"Dashboard"} />
              <Container maxWidth="1440px" sx={{ py: { md: 4, sm: 3, xs: 2 } }}>
                {children}
              </Container>
            </Stack>
            {/* <div className="d-flex">
            <Sidebar user={user} userPermissions={userPermissions} />
            <main className="flex-grow-1">{children}</main>
          </div> */}
          </>
        </UserPermissionsContext.Provider>
      </ToastProvider>
    </AuthenticatedRoute>
  );
}

export default function ClientLayout({ children }) {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <AuthLayoutContent>{children}</AuthLayoutContent>
      </ThemeProvider>
    </Provider>
  );
}
