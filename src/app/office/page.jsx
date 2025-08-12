"use client";
import Header from "@/components/UI/Header/Header";
import OfficeSection from "@/components/UI/Office";
import { useUserPermissions } from "@/context/UserPermissionsContext";

const User = () => {
  const { userPermissions } = useUserPermissions();
  return (
    <>
      <OfficeSection userPermissions={userPermissions} />
    </>
  );
};
export default User;
