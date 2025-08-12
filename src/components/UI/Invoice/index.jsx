"use client";

import React, { useEffect, useRef, useState } from "react";
import Table from "@/components/generic/table/table";
import { getInvoiceApi } from "@/app/api/tracking/trackingApi";
import PaginationControls from "@/components/generic/Paginator/PaginationControls";
import { invoiceTableHeaders } from "@/dummy-data/invoice/invoice";
import InputField from "@/components/generic/form/InputField";
import DeleteModal from "@/components/generic/modal/DeleteModal";
import {
  cloneInvoiceApi,
  destroyBulkInvoiceApi,
  destroyInvoiceApi,
  exportMinifiedApi,
} from "@/app/api/invoice/invoiceApi";
import UploadFileModal from "@/components/generic/modal/UploadFileModal";
import {
  invoiceBulkUploadConst,
  labelBulkUploadConst,
} from "@/app/api/constants/invoice/invoice";
import apiClient from "@/app/api/apiClient";
import InvoiceFilterModal from "@/components/generic/modal/invoice/InvoiceFilterModal";
import Link from "next/link";
import { FaFileInvoice, FaMoneyBillAlt } from "react-icons/fa";
import { baseURL } from "../../../../config";
import CloneModal from "@/components/generic/modal/CloneModal";
import useDebounce from "@/app/hooks/useDebounce";
import { cancelableGet } from "@/utils/cancelableGet";
import { Dropdown } from "react-bootstrap";


const InvoiceSection = ({ page, userPermissions }) => {
  const InvoiceUpload = [
    {
      title: "Rates",
      icon: <FaMoneyBillAlt size={30} />,
      url: invoiceBulkUploadConst,
    },
    {
      title: "Bulk Invoice",
      icon: <FaFileInvoice size={30} />,
      url: invoiceBulkUploadConst,
    },
  ];

  const labelUpload = [
    {
      title: "Bulk Label",
      icon: <FaFileInvoice size={30} />,
      url: labelBulkUploadConst,
    },
  ];

  const [isUploadModal, setUploadModal] = useState(false);
  const [fileUploadLoading, setFileUploadLoading] = useState(false);
  const [options, setOptions] = useState([
    { name: "Basic" },
    { name: "Shipper" },
    { name: "Receiver" },
    { name: "ShipmentInfo" },
    { name: "PaymentInfo" },
  ]);
  const [invoiceData, setInvoiceData] = useState([]);
  const [links, setLinks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState("id");
  const [orderBy, setOrderBy] = useState("desc");
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [progress, setProgress] = useState(1);
  const [selectedTrackingID, setSelectedTrackingID] = useState([]);
  const [isFilterPress, setIsFilterPress] = useState(false);
  const [selectedTab, setSelectedTab] = useState({ name: "Basic" });
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isCloneOpen, setIsCloneOpen] = useState(false);
  const [isFliterModalOpen, setIsFilterModalOpen] = useState(false);
  //filters
  const isBounce = useRef(false)
  const [filter, setFilter] = useState({
    filterValue: "",
    label1value: "",
    label2value: "",
    pickupDate: "",
    labelStatus: "",
    recvInfo: "",
    trackingId: "",
    consignee: "",
    shipperRef: "",
    carrier: [],
    service: [],
    country: []

  });
  const debouncedFilter = useDebounce(filter, isBounce ? 0 : 3000);
  const [carrierOptions, setCarrierOptions] = useState([]);
  const [serviceOptions, setServiceOptions] = useState([]);
  const [countryOptions, setCountryOptions] = useState([]);

  console.log("🚀 ~ InvoiceSection ~ selectedTrackingID:", selectedTrackingID)

  useEffect(() => {
    let isMounted = true;
    let cancelTokens = [];

    async function fetchDropdowns() {
      try {
        // Make all 3 API calls simultaneously
        const [carriersPromise, servicesPromise, countriesPromise] = await Promise.all([
          cancelableGet("carriers", "/api/dropdowns?models[]=Carrier"),
          cancelableGet("services", "/api/dropdowns?models[]=Service"),
          cancelableGet("countries", "/api/dropdowns?models[]=Country")
        ]);

        // Store cancel tokens for cleanup
        cancelTokens = [carriersPromise.cancel, servicesPromise.cancel, countriesPromise.cancel];

        if (isMounted) {
          // Set carriers data
          if (carriersPromise.data) {
            setCarrierOptions(carriersPromise.data.carriers || []);
          }

          // Set services data
          if (servicesPromise.data) {
            setServiceOptions(servicesPromise.data.services || []);
          }

          // Set countries data
          if (countriesPromise.data) {
            setCountryOptions(countriesPromise.data.countries || []);
          }
        }
      } catch (error) {
        console.error("Error fetching dropdown data:", error);
        // Optionally handle error
      }
    }

    fetchDropdowns();

    return () => {
      isMounted = false;
      // Cancel all ongoing requests
      cancelTokens.forEach(cancel => {
        if (cancel) cancel();
      });
    };
  }, []);



  const [loader, setLoader] = useState({
    progressLoader: false,
    tableLoader: true,
  });

  const retrieveInvoice = async () => {
    try {
      const paramLists = {
        currentPage,
        recordsPerPage,
        sortColumn,
        orderBy,
        ...filter,
        carrier: JSON.stringify(filter.carrier),
        service: JSON.stringify(filter.service),
        country: JSON.stringify(filter.country)
      };

      console.log("🚀 ~ paramLists:", paramLists)

      setLoader((prev) => ({ ...prev, tableLoader: true }));
      const response = await getInvoiceApi(paramLists);

      if (response?.data?.data) {
        setInvoiceData(response?.data?.data);
        setLinks(response?.data?.links);
      } else {
        setInvoiceData([]);
        setLinks([]);
      }
    } catch (error) {
      console.error("Error fetching invoice data:", error);
      setInvoiceData([]);
      setLinks([]);
    } finally {
      setLoader((prev) => ({ ...prev, tableLoader: false }));
    }
  };

  // Function to handle selected tracking IDs from Table component
  const handleSelectedTrackingChange = (selectedIds) => {
    setSelectedTrackingID(selectedIds);
  };

  // Function to clear selection
  const clearSelection = () => {
    setSelectedTrackingID([]);
  };

  useEffect(() => {
    setLoader((prev) => ({ ...prev, tableLoader: true }));
    retrieveInvoice();
  }, [recordsPerPage, currentPage, progress, debouncedFilter]);

  useEffect(() => {
    setLoader((prev) => ({ ...prev, tableLoader: false }));
    if (isFilterPress) {
      retrieveInvoice();
      setIsFilterPress(false);
    }
  }, [isFilterPress]);

  const handleRecordsChange = (e) => {
    setRecordsPerPage(e.target.value);
  };

  const confirmedBulkDelete = async (id) => {
    await destroyBulkInvoiceApi(id);
    retrieveInvoice();
    setIsDeleteOpen(false);
  };

  const confirmedDelete = async (id) => {
    await destroyInvoiceApi(id);
    retrieveInvoice();
    setIsDeleteOpen(false);
  };

  const cloneInvoice = async (trackingID, cloneNumber) => {
    await cloneInvoiceApi(trackingID, cloneNumber);
    retrieveInvoice();
    setIsCloneOpen(false);
  };

  const uploadFile = async (file, url) => {
    setFileUploadLoading(true);
    const formData2 = new FormData();
    formData2.append("invoice-file", file, file.name);
    formData2.append("name", file.name);

    setLoader((prev) => ({ ...prev, tableLoader: true }));
    await apiClient.post(url, formData2, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    setLoader((prev) => ({ ...prev, tableLoader: false }));
    setUploadModal(false);
    setFileUploadLoading(false);
    retrieveInvoice();
  };

  const GeneratePdf = () => {
    selectedTrackingID.map((element, index) => {
      const url = `${baseURL}/invoice-pdf/${element}`;
      setTimeout(() => window.open(url, "_blank"), 100 * index);
    });
  };

  const downloadMinified = async () => {
    await exportMinifiedApi(selectedTrackingID);
  };

  const redirectToManifest = () => {
    // Check if any items are selected
    if (selectedTrackingID.length === 0) {
      alert("Please select at least one invoice to go to manifest.");
      return;
    }

    // Create query parameters from current filter state
    const queryParams = new URLSearchParams();

    // Add all non-empty filter values to query params
    // Object.keys(filter).forEach(key => {
    //   if (filter[key] && filter[key] !== "" && filter[key].length > 0) {
    //     if ((key === 'carrier' || key === 'service' || key === 'country') && Array.isArray(filter[key])) {
    //       queryParams.append(key, JSON.stringify(filter[key]));
    //     } else {
    //       queryParams.append(key, filter[key]);
    //     }
    //   }
    // });

    // Add pagination and sorting params
    queryParams.append('currentPage', currentPage);
    queryParams.append('recordsPerPage', recordsPerPage);
    queryParams.append('sortColumn', sortColumn);
    queryParams.append('orderBy', orderBy);

    // Redirect to manifest page with query params
    const manifestUrl = `/invoice/manifest?selectedTrackingIDs=${JSON.stringify(selectedTrackingID)}`;
    console.log("🚀 ~ manifestUrl:", manifestUrl)
    window.location.href = manifestUrl;
  };



  const decodeHtml = (html) => {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  };



  if (
    userPermissions?.length > 0 &&
    ((!userPermissions?.includes("Read Invoice") && page === "invoice") ||
      (!userPermissions?.includes("Read Label") && page === "label"))
  ) {
    return (
      <div className="card mt-5 p-4">
        <div className="row">Access Denied</div>
      </div>
    );
  }

  function columnFilters(value, key) {
    setFilter((prev) => ({
      ...prev,
      [key]: value
    }))

    if (!["recvInfo", "labelStatus"].includes(key)) {
      isBounce.current = true;
    }
  }

  // ✅ Action buttons (includes Statement)
  const actionButtons = [
    {
      condition:
        userPermissions?.includes("Update Invoice") ||
        userPermissions?.includes("Update Label"),
      component: (row) => (
        <Dropdown.Item className="m-auto text-center" onClick={() => {
          window.open(`/${page}/create?id=${row.id}`, "_blank");
        }}>
          <i className="bi bi-pencil"></i> Edit
        </Dropdown.Item>
      ),
    },
    {
      condition: userPermissions?.includes("Generate PDF"),
      component: (row) => (
        <Dropdown.Item className="m-auto text-center" onClick={() => {
          window.open(`${baseURL}/api/invoice-pdf/${row.tracking_id}`, "_blank");
        }}>
          <i className="bi bi-file-earmark-pdf"></i> PDF
        </Dropdown.Item>
      ),
    },
    {
      condition: userPermissions?.includes("Clone Invoice"),
      component: (row) => (
        <Dropdown.Item className="m-auto text-center" onClick={() => {
          setIsCloneOpen(true);
          setSelectedTrackingID([row.tracking_id]);
        }}
        >
          <i className="bi bi-files"></i> Clone
        </Dropdown.Item>
      ),
    },
    {
      condition: userPermissions?.includes("Delete Invoice"),
      component: (row) => (
        <Dropdown.Item className="m-auto text-center" onClick={() => {
          setIsDeleteOpen(true);
          setSelectedTrackingID([row.tracking_id]);
        }}
        >
          <i className="bi bi-trash"></i> Delete
        </Dropdown.Item>
      ),
    },
  ];

  return (
    <>
      <div className="card mt-5 p-4">
        <div className="row">
          <UploadFileModal
            isOpen={isUploadModal}
            setIsOpen={setUploadModal}
            cardTitles={page == "invoice" ? InvoiceUpload : labelUpload}
            loading={fileUploadLoading}
            uploadFile={(file, url) => uploadFile(file, url)}
          />
          <InvoiceFilterModal
            isFliterModalOpen={isFliterModalOpen}
            message={""}
            selectedInvoice={[]}
            setIsFilterModalOpen={setIsFilterModalOpen}
            filterInvoice={(filterValue, label1value, label2value) =>
              setFilter({ filterValue, label1value, label2value })
            }
          />
          <DeleteModal
            isOpen={isDeleteOpen}
            message={`Are you sure you want to delete these invoice?`}
            selectedInvoice={[]}
            selectedTrackingID={selectedTrackingID}
            setIsOpen={setIsDeleteOpen}
            confirmedDelete={(id) => confirmedBulkDelete(id)}
          />

          <div className="col-md-3">
            <InputField
              label={"Filter"}
              type="select"
              value={selectedTab}
              setValue={(value) => setSelectedTab(value)}
              options={options}
            />
          </div>
          <div className="col-md-9">
            <div className="d-flex justify-content-end align-items-center h-100">
              {(userPermissions?.includes("Create Invoice") ||
                userPermissions?.includes("Create Label")) && (
                  <button className="btn">
                    <Link href={`${page}/create`}>
                      <i className="bi bi-plus-circle"></i>
                    </Link>
                  </button>
                )}
              {userPermissions?.includes("Generate PDF") && (
                <button className="btn">
                  <i
                    className="bi bi-cloud-download"
                    onClick={downloadMinified}
                  ></i>
                </button>
              )}
              {/* manifest button */}
              {userPermissions?.includes("Generate PDF") && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={redirectToManifest}
                  title="Go to Manifest"
                  style={{ marginLeft: "8px" }}
                >
                  Go to Manifest
                </button>
              )}
              <button className="btn">
                <i
                  className="bi bi-upload"
                  onClick={() => setUploadModal(true)}
                ></i>
              </button>
              {userPermissions?.includes("Bulk PDF Generate") && (
                <button className="btn">
                  <i
                    className="bi bi-file-earmark-pdf"
                    onClick={GeneratePdf}
                  ></i>
                </button>
              )}
              <button
                className="btn"
                onClick={() => setIsFilterModalOpen(true)}
              >
                <i className="bi bi-funnel"></i>
              </button>
              {userPermissions?.includes("Bulk Delete Invoice") && (
                <button className="btn">
                  <i
                    className="bi bi-trash"
                    onClick={() => setIsDeleteOpen(true)}
                  ></i>
                </button>
              )}
            </div>
          </div>
        </div>

        <CloneModal
          isOpen={isCloneOpen}
          message={`Enter the number of clones for invoice #${selectedTrackingID}`}
          selectedInvoice={selectedTrackingID}
          setIsCloneOpen={setIsCloneOpen}
          cloneInvoice={(trackingID, cloneNumber) =>
            cloneInvoice(trackingID, cloneNumber)
          }
        />

        <Table
          tableHeading={""}
          ColumnFilters={columnFilters}
          selectedTab={selectedTab}
          loader={loader.tableLoader}
          carrierOptions={carrierOptions}
          serviceOptions={serviceOptions}
          setSelectedTracking={handleSelectedTrackingChange}
          selectedTrackingID={selectedTrackingID}
          countryOptions={countryOptions}
          headers={invoiceTableHeaders?.filter((header => header?.section?.includes(selectedTab?.name?.toLowerCase())))}
          data={invoiceData}
          page={"invoice"}
          actionButtons={actionButtons}
          currentFilters={filter}
        />

        <center>
          <PaginationControls
            links={links}
            decodeHtml={decodeHtml}
            fetchLeads={retrieveInvoice}
            setCurrentPage={setCurrentPage}
            recordsPerPage={recordsPerPage}
            handleRecordsChange={handleRecordsChange}
          />
        </center>
      </div>
    </>
  );
};
export default InvoiceSection;