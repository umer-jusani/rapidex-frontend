"use client";

import Header from "@/components/UI/Header/Header";
import TrackingSection from "@/components/UI/Tracking";
import { useUserPermissions } from "@/context/UserPermissionsContext";

const Tracking = () => {
  const { userPermissions } = useUserPermissions();
  return (
    <>

      {userPermissions.includes("Read Tracking") ? (
        <TrackingSection className="mt-5" userPermissions={userPermissions} />
      ) : (
        "Access Denied"
      )}
    </>
  );
};

export default Tracking;
