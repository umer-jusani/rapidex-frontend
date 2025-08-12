"use client";

import AuthenticatedRoute from "@/components/AuthenticatedRoute";
import Sidebar from "@/components/Sidebar/sidebar";
import Header from "@/components/UI/Header/Header";
import UserForm from "@/components/UI/User/UserForm/UserForm";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

// import TrackingSection from "@/components/UI/Tracking";

const UserContent = () => {
  const searchParams = useSearchParams();
  let id = searchParams.get("id");

  return (
    <div className="d-flex">
      <UserForm />
    </div>
  );
};

const UserCreate = () => {
  return (
    <AuthenticatedRoute>
      <Suspense fallback={<div>Loading...</div>}>
        <UserContent />
      </Suspense>
    </AuthenticatedRoute>
  );
};

export default UserCreate;
