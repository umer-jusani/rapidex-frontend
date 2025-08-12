"use client";

import InvoiceSection from "@/components/UI/Invoice";
import { useUserPermissions } from "@/context/UserPermissionsContext";

const Invoice = () => {
  const { userPermissions } = useUserPermissions();
  return (
    <>
      <InvoiceSection page={"invoice"} userPermissions={userPermissions} />
    </>
  );
};

export default Invoice;
