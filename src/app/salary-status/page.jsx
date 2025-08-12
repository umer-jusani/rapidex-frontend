"use client";
import Header from "@/components/UI/Header/Header";
import SalaryStatusSection from "@/components/UI/salaryStatus";
import { useUserPermissions } from "@/context/UserPermissionsContext";

const User = () => {
  const { userPermissions } = useUserPermissions();
  return (
    <>
      <SalaryStatusSection userPermissions={userPermissions} />
    </>
  );
};
export default User;
