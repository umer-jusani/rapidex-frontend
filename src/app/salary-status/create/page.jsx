"use client";

import AuthenticatedRoute from "@/components/AuthenticatedRoute";
import Sidebar from "@/components/Sidebar/sidebar";
import Header from "@/components/UI/Header/Header";
import SalaryStatusForm from "@/components/UI/SalaryStatus/Form/SalaryStatusForm";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

// import TrackingSection from "@/components/UI/Tracking";

const SalaryStatusContent = () => {
  const searchParams = useSearchParams();
  let id = searchParams.get("id");

  return (
    <div className="d-flex">
      <SalaryStatusForm />
    </div>
  );
};

const SalaryStatusCreate = () => {
  return (
    <AuthenticatedRoute>
      <Suspense fallback={<div>Loading...</div>}>
        <SalaryStatusContent />
      </Suspense>
    </AuthenticatedRoute>
  );
};

export default SalaryStatusCreate;
