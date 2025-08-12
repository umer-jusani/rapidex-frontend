"use client";
import Header from "@/components/UI/Header/Header";
import UserSection from "@/components/UI/User";
import { useUserPermissions } from "@/context/UserPermissionsContext";

const User = () => {
  const { userPermissions } = useUserPermissions();
  return (
    <>
      <UserSection userPermissions={userPermissions} />
    </>
  );
};
export default User;
