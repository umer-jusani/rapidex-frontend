"use client";

import AuthenticatedRoute from "@/components/AuthenticatedRoute";
import Sidebar from "@/components/Sidebar/sidebar";
import Header from "@/components/UI/Header/Header";
import PayrollForm from "@/components/UI/Payroll/Form/PayrollForm";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

// import TrackingSection from "@/components/UI/Tracking";

const PayrollContent = () => {
  const searchParams = useSearchParams();
  let id = searchParams.get("id");

  return (
    <div className="d-flex">
      <PayrollForm />
    </div>
  );
};

const PayrollCreate = () => {
  return (
    <AuthenticatedRoute>
      <Suspense fallback={<div>Loading...</div>}>
        <PayrollContent />
      </Suspense>
    </AuthenticatedRoute>
  );
};

export default PayrollCreate;
