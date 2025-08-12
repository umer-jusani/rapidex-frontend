"use client";
import Header from "@/components/UI/Header/Header";
import PayrollSection from "@/components/UI/Payroll";
import { useUserPermissions } from "@/context/UserPermissionsContext";

const User = () => {
  const { userPermissions } = useUserPermissions();
  return (
    <>
      <PayrollSection userPermissions={userPermissions} />
    </>
  );
};
export default User;
