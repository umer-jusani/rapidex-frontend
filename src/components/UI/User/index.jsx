"use client";

import React, { useEffect, useState } from "react";
import Table from "@/components/generic/table/table";
import PaginationControls from "@/components/generic/Paginator/PaginationControls";
import { userTableHeaders } from "@/dummy-data/users/users";
import DeleteModal from "@/components/generic/modal/DeleteModal";
import {
  destroyBulkInvoiceApi,
  exportMinifiedApi,
} from "@/app/api/invoice/invoiceApi";
import { invoiceBulkUploadConst } from "@/app/api/constants/invoice/invoice";
import apiClient from "@/app/api/apiClient";
import InvoiceFilterModal from "@/components/generic/modal/invoice/InvoiceFilterModal";
import Link from "next/link";
import { getUsersApi } from "@/app/api/users/userApi";
import UploadFileModal from "@/components/generic/modal/UploadFileModal";

const UserSection = ({userPermissions}) => {
  const [isUploadModal, setUploadModal] = useState(false);
  const [fileUploadLoading, setFileUploadLoading] = useState(false);
 
  const [data, setData] = useState([]);
  const [links, setLinks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState("id");
  const [orderBy, setOrderBy] = useState("desc");
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [deleteId, setDeleteId] = useState(null);
  const [progress, setProgress] = useState(1);
  const [selectedTrackingID, setSelectedTrackingID] = useState([]);
  const [isFilterPress, setIsFilterPress] = useState(false);
  const [selectedTab, setSelectedTab] = useState({ name: "Basic" });
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isFliterModalOpen, setIsFilterModalOpen] = useState(false);
  const [loader, setLoader] = useState({
    progressLoader: false,
    tableLoader: true,
  });
  const handleClick = (id) => {
    setSelectedTrackingID([]);
    setProgress(id);
  };


  const retrieveData = async (params = {}) => {
    const paramLists = {
      currentPage,
      recordsPerPage,
      sortColumn,
      orderBy,
      ...params,
    };

    setLoader((prevLoader) => ({
      ...prevLoader,
      tableLoader: true,
    }));
    const response = await getUsersApi(paramLists);
    setData(response?.data);
    setLinks(response?.data?.links);
    setLoader((prevLoader) => ({
      ...prevLoader,
      tableLoader: false,
    }));
  };
  const decodeHtml = (html) => {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  };

  useEffect(() => {
    setLoader((prevLoader) => ({
      ...prevLoader,
      tableLoader: true,
    }));
    retrieveData();
  }, [recordsPerPage, currentPage, progress]);

  useEffect(() => {
    setLoader((prevLoader) => ({
      ...prevLoader,
      tableLoader: false,
    }));
    if (isFilterPress == true) {
      retrieveData();
      setIsFilterPress(false);
    }
  }, [isFilterPress]);
  const handleDelete = () => {
    setData(data.filter((item) => item.id !== deleteId)); // Remove the selected tracking detail
    setShowDeleteModal(false); // Close the delete modal
    setDeleteId(null); // Reset delete ID
  };
  const handleRecordsChange = (e) => {
    setRecordsPerPage(e.target.value);
  };



  const confirmedBulkDelete = async (id) => {
    await destroyBulkInvoiceApi(id);
    retrieveData();
    setIsDeleteOpen(false);
  };

  const uploadFile = async (file) => {
    setFileUploadLoading(true);
    const formData2 = new FormData();
    console.log("file", file);
    console.log("file.name", file.name);
    formData2.append("invoice-file", file, file.name);
    console.log("file23", formData2);
    formData2.append("name", file.name);

    if (file && file instanceof File) {
      console.log("File is valid:", file);
      console.log("formData299", formData2);
    } else {
      console.log("File is invalid");
    }
    // Log the contents of formData by iterating through it
    for (let [key, value] of formData2.entries()) {
      console.log(`${key}: ${value}`);
    }

    console.log(file.type); // This should match the file type (e.g., 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    console.log(file.size);

    const url = `${invoiceBulkUploadConst}`;
    console.log("3");
    setLoader((prevLoader) => ({
      ...prevLoader,
      tableLoader: true,
    }));

    const response = await apiClient.post(url, formData2, {
      headers: {
        "Content-Type": "multipart/form-data", // This will be set dynamically
      },
    });
    setLoader((prevLoader) => ({
      ...prevLoader,
      tableLoader: false,
    }));
    setUploadModal(false);
    setFileUploadLoading(false);
    retrieveData();
    // uploadBulkInvoiceApi(formData2);
  };
  {
    // console.log("sadsduserPermissions", userPermissions)
  }
  const actionButtons = [
    {
      condition: userPermissions?.includes("Update Users"),
      component: (row) => (
        <Link href={`office/create?id=${row.id}`}>
          <i className="bi bi-pencil"></i>
        </Link>
      ),
    },
    // {
    //   condition: userPermissions?.includes("Delete Invoice"),
    //   component: (row) => (
    //     <i
    //       className="bi bi-trash"
    //       onClick={() => {
    //         setIsDeleteOpen(true);
    //         setSelectedTrackingID([row.id]);
    //       }}
    //     ></i>
    //   ),
    // },
  ];
  return (
    <>
      <div className="card  mt-5 p-4">
        <div className="row">
          <UploadFileModal
            isOpen={isUploadModal}
            setIsOpen={setUploadModal}
            loading={fileUploadLoading}
            uploadFile={(file) => uploadFile(file)}
          />
          <InvoiceFilterModal
            isFliterModalOpen={isFliterModalOpen}
            message={""}
            selectedInvoice={[]}
            setIsFilterModalOpen={setIsFilterModalOpen}
            filterInvoice={(filterValue, label1value, label2value) => {
              retrieveData({ filterValue, label1value, label2value });
            }}
          />
          <DeleteModal
            isOpen={isDeleteOpen}
            message={`Are you sure you want to delete this User?`}
            selectedInvoice={[]}
            selectedTrackingID={selectedTrackingID}
            setIsOpen={setIsDeleteOpen}
            confirmedDelete={(id) => confirmedBulkDelete(id)}
          />
          <div className="col-md-3">
          </div>
          <div className="col-md-9">
            <div className="d-flex justify-content-end align-items-center h-100">
              <button className="btn">
                <Link href="office/create">
                  <i className="bi bi-plus-circle"></i>
                </Link>
              </button>
            </div>
          </div>
        </div>

        <Table
          tableHeading={""}
          loader={loader.tableLoader}
          headers={userTableHeaders}
          data={data}
          actionButtons={actionButtons}
          baseUrl={"users"}
          onDelete={(id) => {
            setDeleteId(id);
            setShowDeleteModal(true);
          }}  
          setSelectedTracking={setSelectedTrackingID}
        />
        <center>
          <PaginationControls
            links={links}
            decodeHtml={decodeHtml}
            fetchLeads={retrieveData}
            setCurrentPage={setCurrentPage}
            recordsPerPage={recordsPerPage}
            handleRecordsChange={handleRecordsChange}
          />
        </center>
      </div>
    </>
  );
};

export default UserSection;
