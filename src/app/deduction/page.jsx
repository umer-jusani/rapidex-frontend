"use client";
import Header from "@/components/UI/Header/Header";
// import DeductionSection from "@/components/UI/Deduction";
import { useUserPermissions } from "@/context/UserPermissionsContext";

const DeductionPage = () => {
  const { userPermissions } = useUserPermissions();
  return (
    <>
      {/* <DeductionSection userPermissions={userPermissions} /> */}
    </>
  );
};

export default DeductionPage;