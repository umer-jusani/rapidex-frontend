"use client";
import { useState } from "react";
import LedgerCreation from "@/components/UI/Ledger/ledgerCreation/LedgerCreation";
import LedgerMapping from "@/components/UI/Ledger/LegerMapping/LedgerMapping";
import { getLegerApi } from "@/app/api/invoice/ledger/ledger";

const Ledger = () => {
  const [data, setData] = useState([]);
  const [links, setLinks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState("id");
  const [orderBy, setOrderBy] = useState("desc");
  const [recordsPerPage, setRecordsPerPage] = useState(10);

  const retrieveData = async (params = {}) => {
    const paramLists = {
      currentPage,
      recordsPerPage,
      sortColumn,
      orderBy,
      ...params,
    };

    try {
      const response = await getLegerApi(paramLists);
      setData(response?.data || []);
      setLinks(response?.data?.links || []);
    } catch (err) {
      console.error("Error fetching ledger data:", err);
    }
  };

  return (
    <>
      <LedgerCreation
        setData={setData}
        data={data}
        retrieveData={retrieveData} // pass down
      />
      <LedgerMapping
        data2={data}
        links={links}
        setCurrentPage={setCurrentPage}
        recordsPerPage={recordsPerPage}
        setRecordsPerPage={setRecordsPerPage}
        retrieveData={retrieveData}
      />
    </>
  );
};

export default Ledger;
