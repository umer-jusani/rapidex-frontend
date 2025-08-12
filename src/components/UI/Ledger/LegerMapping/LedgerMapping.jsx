"use client";

import React, { useEffect, useState, useRef } from "react";
import Table from "@/components/generic/table/table";
import PaginationControls from "@/components/generic/Paginator/PaginationControls";
import DeleteModal from "@/components/generic/modal/DeleteModal";
import UploadFileModal from "@/components/generic/modal/UploadFileModal";
import InvoiceFilterModal from "@/components/generic/modal/invoice/InvoiceFilterModal";
import Link from "next/link";
import { ledgerTableHeaders } from "@/dummy-data/invoice/Ledger/ledger";
import StatementOffCanvas from "../../Invoice/Statement/Statement";
import { baseURL } from "../../../../../config";

const LedgerMapping = ({
  data2,
  links,
  setCurrentPage,
  recordsPerPage,
  setRecordsPerPage,
  retrieveData,
  userPermissions,
}) => {
  const [isUploadModal, setUploadModal] = useState(false);
  const [fileUploadLoading, setFileUploadLoading] = useState(false);
  const [statementData, setStatementData] = useState(null); // ✅ NEW
  const [deleteId, setDeleteId] = useState(null);
  const [isStatementOpen, setIsStatementOpen] = useState(false);
  const [progress, setProgress] = useState(1);
  const [selectedTrackingID, setSelectedTrackingID] = useState(null);
  const [isFilterPress, setIsFilterPress] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isFliterModalOpen, setIsFilterModalOpen] = useState(false);
  const [loader, setLoader] = useState({
    progressLoader: false,
    tableLoader: false,
  });

  const isFirstLoad = useRef(true);

  const decodeHtml = (html) => {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  };

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      retrieveData(); // Initial load
    } else {
      retrieveData(); // Re-fetch on pagination change
    }
  }, [recordsPerPage, progress]);

  useEffect(() => {
    if (isFilterPress) {
      retrieveData();
      setIsFilterPress(false);
    }
  }, [isFilterPress]);

  const handleDelete = () => {
    setIsDeleteOpen(false);
    setDeleteId(null);
  };

  const handleRecordsChange = (e) => {
    setRecordsPerPage(parseInt(e.target.value));
  };

  const actionButtons = [
    {
      condition: true,
      component: (row) => (
        <Link href={`${baseURL}/${row.url}`}>
          <i className="bi bi-eye"></i>
        </Link>
      ),
    },
      {
      condition: true,
      component: (row) => (
        <Link href={`${baseURL}/api/export/statements/${row.ledger_id}`}>
          <i className="bi bi-journal-text"></i>
        </Link>
      ),
    },
    {
      condition: !userPermissions?.includes("Delete Invoice"),
      component: (row) => (
        <i
          className="bi bi-file-earmark"
          onClick={() => {
            console.log("row checking...", row);
            setStatementData(row);
            setIsStatementOpen(true);
          }}
        ></i>
      ),
    },
    {
      condition: !userPermissions?.includes("Delete Invoice"),
      component: (row) => (
        <i
          className="bi bi-trash"
          onClick={() => {
            setSelectedTrackingID(row.id);
            setIsDeleteOpen(true);
          }}
        ></i>
      ),
    },
  ];

  return (
    <div className="card mt-5 p-4">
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
          message={`Are you sure you want to delete this ledger?`}
          selectedInvoice={[]}
          selectedTrackingID={selectedTrackingID}
          setIsOpen={setIsDeleteOpen}
          confirmedDelete={handleDelete}
        />
        <div className="col-md-3"></div>
        <div className="col-md-9">
          <div className="d-flex justify-content-end align-items-center h-100"></div>
        </div>
      </div>

      <Table
        tableHeading={""}
        loader={loader.tableLoader}
        headers={ledgerTableHeaders}
        data={data2}
        actionButtons={actionButtons}
        baseUrl={"users"}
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

      {statementData?.id && (
        <StatementOffCanvas
          isOpen={isStatementOpen}
          onClose={() => setIsStatementOpen(false)}
          ledger={statementData}
          themeName="darkPurple"
          invoiceId={statementData?.id}
        />
      )}
    </div>
  );
};

export default LedgerMapping;