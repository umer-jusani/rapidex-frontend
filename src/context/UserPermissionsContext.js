"use client";

import { createContext, useContext } from "react";

export const UserPermissionsContext = createContext([]);

export const useUserPermissions = () => {
  return useContext(UserPermissionsContext);
};
