"use client";
import Header from "@/components/UI/Header/Header";
import InvoiceSection from "@/components/UI/Invoice";
import { useUserPermissions } from "@/context/UserPermissionsContext";
const Label = () => {
  const {userPermissions} = useUserPermissions();
  return (
    <>
      <InvoiceSection page={"label"} userPermissions={userPermissions} />
    </>
  );
};
export default Label;
