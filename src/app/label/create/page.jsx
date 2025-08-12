"use client";
import Header from "@/components/UI/Header/Header";
import InvoiceForm from "@/components/UI/Invoice/InvoiceForm/InvoiceForm";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const LabelContent = () => {
  const searchParams = useSearchParams();
  let id = searchParams.get("id");
  return (
    <>
      <InvoiceForm page="label" />
    </>
  );
};

const LabelCreate = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LabelContent />
    </Suspense>
  );
};

export default LabelCreate;
