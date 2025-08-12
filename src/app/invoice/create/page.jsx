"use client";
import Header from "@/components/UI/Header/Header";
import InvoiceForm from "@/components/UI/Invoice/InvoiceForm/InvoiceForm";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

// import TrackingSection from "@/components/UI/Tracking";

const InvoiceContent = () => {
  const searchParams = useSearchParams();
  let id = searchParams.get("id");
  return (
    <>
      <InvoiceForm page="invoice" />
    </>
  );
};

const InvoiceCreate = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <InvoiceContent />
    </Suspense>
  );
};

export default InvoiceCreate;
