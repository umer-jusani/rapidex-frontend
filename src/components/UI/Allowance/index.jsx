"use client";

import React, { useEffect, useState } from "react";
import Table from "@/components/generic/table/table";
import PaginationControls from "@/components/generic/Paginator/PaginationControls";
import { allowanceTableHeaders } from "@/dummy-data/allowance/allowance";
import { destroyBulkAllowanceApi, getAllowancesApi } from "@/app/api/allowance/allowanceApi";
import Link from "next/link";
import DeleteModal from "@/components/generic/modal/DeleteModal";

const AllowanceSection = ({ userPermissions }) => {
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
    const response = await getAllowancesApi(paramLists);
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

  const handleRecordsChange = (e) => {
    setRecordsPerPage(e.target.value);
  };

  const confirmedBulkDelete = async (id) => {
    await destroyBulkAllowanceApi(id);
    retrieveData();
    setIsDeleteOpen(false);
  };

  const actionButtons = [
    {
      condition: userPermissions?.includes("Create Invoice"),
      component: (row) => (
        <Link href={`allowance/create?id=${row.id}`}>
          <i className="bi bi-pencil"></i>
        </Link>
      ),
    },
  ];

  return (
    <>
      <div className="card mt-5 p-4">
        <div className="row">
          <DeleteModal
            isOpen={isDeleteOpen}
            message={`Are you sure you want to delete these allowances?`}
            selectedInvoice={[]}
            selectedTrackingID={selectedTrackingID}
            setIsOpen={setIsDeleteOpen}
            confirmedDelete={(id) => confirmedBulkDelete(id)}
          />
          <div className="col-md-3"></div>
          <div className="col-md-9">
            <div className="d-flex justify-content-end align-items-center h-100">
              {/* {userPermissions?.includes("Create Allowance") && ( */}
                <button className="btn">
                  <Link href="/allowance/create">
                    <i className="bi bi-plus-circle"></i>
                  </Link>
                </button>
              {/* )}
              {userPermissions?.includes("Bulk Delete Allowance") && ( */}
                <button className="btn">
                  <i
                    className="bi bi-trash"
                    onClick={() => setIsDeleteOpen(true)}
                  ></i>
                </button>
              {/* )} */}
            </div>
          </div>
        </div>

        <Table
          tableHeading={"Allowances"}
          loader={loader.tableLoader}
          headers={allowanceTableHeaders}
          data={data}
          actionButtons={actionButtons}
          baseUrl={"allowance"}
          onDelete={(id) => {
            setDeleteId(id);
            setIsDeleteOpen(true);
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

export default AllowanceSection;