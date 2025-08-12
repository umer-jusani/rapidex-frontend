"use client";

import AuthenticatedRoute from "@/components/AuthenticatedRoute";
import Sidebar from "@/components/Sidebar/sidebar";
import Header from "@/components/UI/Header/Header";
import OfficeForm from "@/components/UI/Office/Form/OfficeForm";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

// import TrackingSection from "@/components/UI/Tracking";

const OfficeContent = () => {
  const searchParams = useSearchParams();
  let id = searchParams.get("id");

  return (
    <div className="d-flex">
      <Header title={id ? "Update Office" : "New Office"} />
      <OfficeForm />
    </div>
  );
};

const OfficeCreate = () => {
  return (
    <AuthenticatedRoute>
      <Suspense fallback={<div>Loading...</div>}>
        <OfficeContent />
      </Suspense>
    </AuthenticatedRoute>
  );
};

export default OfficeCreate;
