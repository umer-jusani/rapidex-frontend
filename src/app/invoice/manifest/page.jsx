"use client";

import Header from "@/components/UI/Header/Header";
import ManifestSection from "@/components/UI/Invoice/Manifest";
import { useUserPermissions } from "@/context/UserPermissionsContext";

const Manifest = () => {
  const { userPermissions } = useUserPermissions();
  
  return (
    <>
      <ManifestSection userPermissions={userPermissions} />
    </>
  );
};

export default Manifest;
