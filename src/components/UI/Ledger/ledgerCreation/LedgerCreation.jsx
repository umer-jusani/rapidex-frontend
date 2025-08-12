"use client";

import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../style.css";

import PaginationControls from "@/components/generic/Paginator/PaginationControls";
import InputField from "@/components/generic/form/InputField";
import { getClientApi } from "@/app/api/invoice/invoiceApi";
import { getInvoiceUnsettledApi } from "@/app/api/tracking/trackingApi";

import { FaSearch, FaFilter, FaFilePdf } from "react-icons/fa";
import { addToLedgerApi, storeLedgereApi } from "@/app/api/ledger/ledger";
import { invoiceTableHeaders2 } from "@/dummy-data/invoice/invoice";
import Table from "@/components/generic/table/table";
import { FaSync, FaFileAlt } from "react-icons/fa"; // Sync & Statement icons

const LedgerCreation = ({ retrieveData, data }) => {
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [formData, setFormData] = useState({ from: "", to: "" });
  const [searchTerm, setSearchTerm] = useState("");
  const [links, setLinks] = useState([]);
  const [invoiceLinks, setInvoiceLinks] = useState([]);
  const [currentPageClients, setCurrentPageClients] = useState(1);
  const [currentPageInvoices, setCurrentPageInvoices] = useState(1);
  const [recordsPerPageClients, setRecordsPerPageClients] = useState(10);
  const [recordsPerPageInvoices, setRecordsPerPageInvoices] = useState(10);
  const [selectedTracking, setSelectedTracking] = useState([]);
  const [filterType, setFilterType] = useState("");
  const [filter, setFilter] = useState({
    filterValue: "",
    label1value: "",
    label2value: "",
  });
  const [filterDateValue, setFilterDateValue] = useState("");
  const [filterShippingReference, setFilterShippingReference] = useState("");
  const [selectedTrackingID, setSelectedTrackingID] = useState([]);
  const [invoiceData, setInvoiceData] = useState([]);
  const [sortColumn, setSortColumn] = useState("id");
  const [orderBy, setOrderBy] = useState("desc");

  const [loader, setLoader] = useState({
    progressLoader: false,
    tableLoader: true,
  });

  useEffect(() => {
    retrieveClients();
  }, [currentPageClients, recordsPerPageClients, searchTerm]);

  useEffect(() => {
    retrieveInvoice();
  }, [filterDateValue]);

  useEffect(() => {
    setLoader((prev) => ({ ...prev, tableLoader: true }));
    retrieveInvoice();
  }, [recordsPerPageInvoices, currentPageInvoices, filter]);

  const retrieveInvoice = async () => {
    const paramLists = {
      currentPage: currentPageInvoices,
      recordsPerPage: recordsPerPageInvoices,
      sortColumn,
      orderBy,
      filterValue: filterType.name,
      label1value: formData.from ? formData.from : filterDateValue,
      label2value: formData.to ? formData.to : undefined,
    };
    setLoader((prev) => ({ ...prev, tableLoader: true }));
    const response = await getInvoiceUnsettledApi(paramLists);
    setInvoiceData(response?.data?.data);
    setInvoiceLinks(response?.data?.links);
    setLoader((prev) => ({ ...prev, tableLoader: false }));
  };

  const retrieveClients = async (params = {}) => {
    const paramLists = {
      currentPage: currentPageClients,
      recordsPerPage: recordsPerPageClients,
      searchTerm,
      ...params,
    };
    try {
      const response = await getClientApi(paramLists);
      const clientData = response?.data?.data || [];
      setClients(clientData);
      setFilteredClients(clientData);
      setLinks(response?.data?.links || []);
    } catch (error) {
      console.error("Error fetching clients:", error);
    }
  };

  const decodeHtml = (html) => {
    if (typeof window === "undefined") return html;
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  };

  const handleRecordsChangeClients = (e) => {
    setRecordsPerPageClients(Number(e.target.value));
  };

  const handleRecordsChangeInvoices = (e) => {
    setRecordsPerPageInvoices(Number(e.target.value));
  };

  const handleSync = async (id) => {
    console.log("Syncing client with ID:", id);
    const payload = { company: id,  date: new Date().toISOString() };
    const res = await storeLedgereApi(payload);
  };
  const applyFilters = async () => {
    if (selectedTracking.length === 0) {
      alert("Please select a shipper reference.");
      return;
    }
    const payload = { company: filter.label1value };
    try {
      const res = await storeLedgereApi(payload);
      console.log("Ledger stored:", res);
      retrieveData();
      alert("Ledger sent to backend successfully!");
    } catch (err) {
      console.error("Error storing ledger:", err);
      alert("Error sending ledger to backend.");
    }
  };

  const addToLedger = async () => {
    const payload = {
      company: filter.label1value,
      tracking: selectedTrackingID,
      ledger: filterShippingReference,
    };
    const res = await addToLedgerApi(payload);
    console.log("Payload for ledger:", payload);
  };

  const handleCardClick = (name) => {
    setFilter((prev) => ({
      ...prev,
      filterValue: "Shipping Reference",
      label1value: name,
    }));
    setSelectedTracking([name]);
  };

  useEffect(() => {
    const filtered = clients?.filter((client) =>
      client.name?.toLowerCase()?.includes(searchTerm?.toLowerCase())
    );
    setFilteredClients(filtered);
  }, [searchTerm, clients]);

  return (
    <>
      <button
        className="btn btn-light border rounded-pill mt-4 px-3 py-2 small shadow-sm"
        data-bs-toggle="offcanvas"
        data-bs-target="#ledgerOffcanvas"
      >
        <FaFilter className="me-2" /> Ledger Options
      </button>

      <div
        className="offcanvas w-100 offcanvas-end"
        tabIndex="-1"
        id="ledgerOffcanvas"
        style={{ overflowY: "auto", fontSize: "0.85rem" }}
      >
        <div className="container-fluid py-4">
          <h6 className="fw-semibold mb-3">Ledger Settings</h6>
          <div className="row">
            <div className="col-md-6">
              <div className="row g-2 mb-3 align-items-end">
                <div className="col-md-6">
                  <InputField
                    label={"Shipping Reference"}
                    type={"select"}
                    value={filterShippingReference}
                    options={data.map((client) => ({
                      name: client.ledger_id,
                      value: client.id,
                    }))}
                    setValue={setFilterShippingReference}
                  />
                </div>
              </div>

              <button
                className="btn btn-outline-dark w-100 small mb-3 d-flex align-items-center justify-content-center gap-2"
                onClick={addToLedger}
              >
                <FaFilePdf /> Add to the ledger
              </button>

              <h6 className="fw-semibold mb-3">Invoices</h6>
              <Table
                tableHeading={""}
                selectedTab={""}
                loader={false}
                headers={invoiceTableHeaders2}
                data={invoiceData}
                page={""}
                actionButtons={[]}
                setSelectedTracking={setSelectedTrackingID}
              />

              <PaginationControls
                links={invoiceLinks}
                decodeHtml={decodeHtml}
                fetchLeads={retrieveInvoice}
                setCurrentPage={setCurrentPageInvoices}
                recordsPerPage={recordsPerPageInvoices}
                handleRecordsChange={handleRecordsChangeInvoices}
              />
            </div>

            <div className="col-md-6">
              <button
                className="btn btn-outline-dark w-100 small mb-3 d-flex align-items-center justify-content-center gap-2"
                onClick={applyFilters}
              >
                <FaFilePdf />
                Create Ledger
              </button>

              <h6 className="fw-semibold mb-3">Shipper</h6>
              <div className="row">
                <div className="col-md-6">
                  <InputField
                    label="Type"
                    type="select"
                    options={[
                      { name: "Date", value: "date" },
                      { name: "Month", value: "month" },
                      { name: "Year", value: "year" },
                      { name: "From To", value: "From To" },
                    ]}
                    value={filterType.name}
                    setValue={(value) => setFilterType(value)}
                  />
                </div>

                {filterType.name === "From To" && (
                  <>
                    <div className="col-md-3">
                      <InputField
                        label="From"
                        type="date"
                        value={formData.from}
                        setValue={(value) =>
                          setFormData({ ...formData, from: value })
                        }
                      />
                    </div>
                    <div className="col-md-3">
                      <InputField
                        label="To"
                        type="date"
                        value={formData.to}
                        setValue={(value) =>
                          setFormData({ ...formData, to: value })
                        }
                      />
                    </div>
                  </>
                )}

                {["Date", "Month", "Year"].includes(filterType.name) && (
                  <div className="col-md-6">
                    <InputField
                      label={filterType.name}
                      type={filterType.name.toLowerCase()}
                      value={filterDateValue}
                      setValue={setFilterDateValue}
                    />
                  </div>
                )}
              </div>
              <div className="mb-3">
                <InputField
                  label="Search Shipper"
                  type="text"
                  value={searchTerm}
                  setValue={(value) => setSearchTerm(value)}
                  icon={<FaSearch />}
                />
              </div>

              <div className="row g-2">
                {filteredClients.map((client, index) => (
                  <div
                    key={index}
                    className="col-md-4"
                    onClick={() => handleCardClick(client.name)}
                  >
                    <div
                      className={`card ledger-card ${
                        selectedTracking.includes(client.name) ? "selected" : ""
                      }`}
                    >
                      <div className="card-body p-2 d-flex justify-content-between align-items-center">
                        <small className="fw-semibold">{client.name}</small>
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSync(client.id);
                            }}
                            title="Sync"
                          >
                            <FaSync />
                          </button>
                          <button
                            className="btn btn-sm btn-outline-success"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStatement(client.id);
                            }}
                            title="View Statement"
                          >
                            <FaFileAlt />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <PaginationControls
                links={links}
                decodeHtml={(html) => html}
                fetchLeads={retrieveClients}
                setCurrentPage={setCurrentPageClients}
                recordsPerPage={recordsPerPageClients}
                handleRecordsChange={handleRecordsChangeClients}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LedgerCreation;
