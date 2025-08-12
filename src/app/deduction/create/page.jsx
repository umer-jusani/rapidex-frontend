"use client";

import AuthenticatedRoute from "@/components/AuthenticatedRoute";
import Sidebar from "@/components/Sidebar/sidebar";
import Header from "@/components/UI/Header/Header";
// import DeductionForm from "@/components/UI/Deduction/Form/DeductionForm"; // Update this import
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const DeductionContent = () => {
  const searchParams = useSearchParams();
  let id = searchParams.get("id");

  return (
    <div className="d-flex">
      {/* <DeductionForm /> */}
    </div>
  );
};

const DeductionCreate = () => {
  return (
    <AuthenticatedRoute>
      <Suspense fallback={<div>Loading...</div>}>
        <DeductionContent />
      </Suspense>
    </AuthenticatedRoute>
  );
};

export default DeductionCreate;