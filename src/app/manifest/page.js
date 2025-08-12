"use client";

import { getInvoiceManifestApi } from "@/app/api/tracking/trackingApi";
import Header from "@/components/UI/Header/Header";
import { invoiceTableHeaders } from "@/dummy-data/invoice/invoice";
import Table from "@/components/generic/table/table";
import PaginationControls from "@/components/generic/Paginator/PaginationControls";
import { useUserPermissions } from "@/context/UserPermissionsContext";
import { cancelableGet } from "@/utils/cancelableGet";
import { useEffect, useRef, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import Link from "next/link";
import { baseURL } from "../../../config";
import { exportMinifiedApi } from "@/app/api/invoice/invoiceApi";
import InputField from "@/components/generic/form/InputField";
import UIButton from "@/shared/pure-components/button/button";
import { Typography } from "@mui/material";

const Manifest = () => {
    const { userPermissions } = useUserPermissions();
    const [links, setLinks] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortColumn, setSortColumn] = useState("id");
    const [orderBy, setOrderBy] = useState("desc");
    const [recordsPerPage, setRecordsPerPage] = useState(10);
    const [selectedTrackingID, setSelectedTrackingID] = useState([]);



    // Get filters from URL parameters if available
    const getFiltersFromURL = () => {
        if (typeof window !== 'undefined') {
            const urlParams = new URLSearchParams(window.location.search);
            return {
                filterValue: urlParams.get('filterValue') || "",
                label1value: urlParams.get('label1value') || "",
                label2value: urlParams.get('label2value') || "",
                pickupDate: urlParams.get('pickupDate') || "",
                labelStatus: urlParams.get('labelStatus') || "",
                recvInfo: urlParams.get('recvInfo') || "",
                carrier: urlParams.get('carrier') ? JSON.parse(urlParams.get('carrier')) : [],
                service: urlParams.get('service') ? JSON.parse(urlParams.get('service')) : [],
                country: urlParams.get('country') ? JSON.parse(urlParams.get('country')) : [],
                trackingId: urlParams.get('trackingId') || "",
                consignee: urlParams.get('consignee') || "",
                shipperRef: urlParams.get('shipperRef') || ""
            };
        }
        return {
            filterValue: "",
            label1value: "",
            label2value: "",
            pickupDate: "",
            labelStatus: "",
            recvInfo: "",
            carrier: [],
            service: [],
            country: [],
            trackingId: "",
            consignee: "",
            shipperRef: ""
        };
    };

    //filters
    const isBounce = useRef(false);
    const [filter, setFilter] = useState(getFiltersFromURL());
    const debouncedFilter = useDebounce(filter, isBounce ? 0 : 3000);
    const [carrierOptions, setCarrierOptions] = useState([]);
    const [serviceOptions, setServiceOptions] = useState([]);
    const [countryOptions, setCountryOptions] = useState([]);
    const [manifestData, setManifestData] = useState([]);
    const [selectedTab, setSelectedTab] = useState({ name: "Basic" });

    // Get pagination parameters from URL if available
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const urlParams = new URLSearchParams(window.location.search);
            const pageFromUrl = urlParams.get('currentPage');
            const recordsFromUrl = urlParams.get('recordsPerPage');
            const sortFromUrl = urlParams.get('sortColumn');
            const orderFromUrl = urlParams.get('orderBy');

            if (pageFromUrl) setCurrentPage(parseInt(pageFromUrl));
            if (recordsFromUrl) setRecordsPerPage(parseInt(recordsFromUrl));
            if (sortFromUrl) setSortColumn(sortFromUrl);
            if (orderFromUrl) setOrderBy(orderFromUrl);
        }
    }, []);

    useEffect(() => {
        let isMounted = true;
        let cancelTokens = [];

        async function fetchDropdowns() {
            try {
                console.log("🚀 Fetching dropdown data...");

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
                        console.log("🚀 Set carriers:", carriersPromise.data.carriers || []);
                    }

                    // Set services data
                    if (servicesPromise.data) {
                        setServiceOptions(servicesPromise.data.services || []);
                        console.log("🚀 Set services:", servicesPromise.data.services || []);
                    }

                    // Set countries data
                    if (countriesPromise.data) {
                        setCountryOptions(countriesPromise.data.countries || []);
                        console.log("🚀 Set countries:", countriesPromise.data.countries || []);
                    }
                }
            } catch (error) {
                console.error("❌ Error fetching dropdown data:", error);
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

    const retrieveManifest = async () => {
        const paramLists = {
            currentPage,
            recordsPerPage,
            sortColumn,
            orderBy,
            ...filter,
            carrier: JSON.stringify(filter.carrier),
            service: JSON.stringify(filter.service || []),
            country: JSON.stringify(filter.country || [])
        };

        console.log("🚀 ~ retrieveManifest ~ paramLists:", paramLists);

        setLoader((prev) => ({ ...prev, tableLoader: true }));
        const response = await getInvoiceManifestApi(paramLists);
        setManifestData(response?.data?.data);
        setLinks(response?.data?.links);
        setLoader((prev) => ({ ...prev, tableLoader: false }));
    };

    useEffect(() => {
        setLoader((prev) => ({ ...prev, tableLoader: true }));
        retrieveManifest();
    }, [recordsPerPage, currentPage, debouncedFilter]);

    // Reset selection when data changes
    useEffect(() => {
        setSelectedTrackingID([]);
    }, [manifestData]);



    const handleRecordsChange = (e) => {
        setRecordsPerPage(e.target.value);
    };



    const decodeHtml = (html) => {
        const txt = document.createElement("textarea");
        txt.innerHTML = html;
        return txt.value;
    };

    if (
        userPermissions?.length > 0 &&
        !userPermissions?.includes("Read Invoice")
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
        }));

        if (!["recvInfo", "labelStatus"].includes(key)) {
            isBounce.current = true;
        }
    }

    const actionButtons = [
        {
            condition: userPermissions?.includes("Update Invoice"),
            component: (row) => (
                <Link href={`/invoice/create?id=${row.id}`}>
                    <i className="bi bi-pencil"></i>
                </Link>
            ),
        },
        {
            condition: userPermissions?.includes("Generate PDF"),
            component: (row) => (
                <a
                    href={`${baseURL}/api/invoice-pdf/${row.tracking_id}`}
                    target="_blank"
                    style={{ textDecoration: "none" }}
                >
                    <i className="bi bi-file-earmark-pdf"></i>
                </a>
            ),
        },
    ];


    const exportMinified = async () => {
        try {
            if (selectedTrackingID.length === 0) {
                // If no items selected, export all
                const response = await exportMinifiedApi(manifestData?.map(item => item.tracking_id));
                console.log("Exporting all items:", response);
            } else {
                // Export only selected items
                const response = await exportMinifiedApi(selectedTrackingID);
                console.log("Exporting selected items:", response);
            }
        } catch (error) {
            console.error("Export failed:", error);
        }
    }

    // Function to handle selected tracking IDs from Table component
    const handleSelectedTrackingChange = (selectedIds) => {
        setSelectedTrackingID(selectedIds);
    };

    // Function to clear selection
    const clearSelection = () => {
        setSelectedTrackingID([]);
    };


    return (
        <>
            {/* <InvoiceSection page={"manifest"} userPermissions={userPermissions} /> */}

            <>
                <div className="card mt-5 p-4">
                    <div className="col-md-6">
                        <h4 className="mb-0">Manifest</h4>
                    </div>

                    <div className="row">
                        <div className="col-md-3">
                            <InputField
                                label={"Filter"}
                                type="select"
                                value={selectedTab}
                                setValue={(value) => setSelectedTab(value)}
                                options={[
                                    { name: "Basic" },
                                    { name: "Shipper" },
                                    { name: "Receiver" },
                                    { name: "ShipmentInfo" },
                                    { name: "PaymentInfo" },
                                ]}
                            />
                        </div>

                        <div className="col-md-9 d-flex justify-content-end align-items-center">
                            {selectedTrackingID.length > 0 && (
                                <>
                                    <span className="me-3 text-muted">
                                        {selectedTrackingID.length} item(s) selected
                                    </span>
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary btn-sm me-2"
                                        onClick={clearSelection}
                                        title="Clear Selection"
                                    >
                                        <i className="bi bi-x-circle me-1"></i>
                                        Clear
                                    </button>
                                </>
                            )}

                            {userPermissions?.includes("Generate PDF") ? (
                                <UIButton callback={exportMinified} size="medium">
                                    {selectedTrackingID.length > 0 ? `Export (${selectedTrackingID.length})` : "Export"}
                                </UIButton>
                            ) : null}


                        </div>
                    </div>


                    <Table
                        tableHeading={"Manifest Data"}
                        ColumnFilters={columnFilters}
                        selectedTab={{ name: "Basic" }}
                        loader={loader.tableLoader}
                        carrierOptions={carrierOptions}
                        serviceOptions={serviceOptions}
                        countryOptions={countryOptions}
                        headers={invoiceTableHeaders?.filter((header => header?.section?.includes(selectedTab?.name?.toLowerCase()) && header.name !== "Action"))}
                        data={manifestData}
                        page={"manifest"}
                        actionButtons={actionButtons}
                        setSelectedTracking={handleSelectedTrackingChange}
                        selectedTrackingID={selectedTrackingID}
                        currentFilters={filter}
                        isShowFilter={true}
                    />

                    <center>
                        <PaginationControls
                            links={links}
                            decodeHtml={decodeHtml}
                            fetchLeads={retrieveManifest}
                            setCurrentPage={setCurrentPage}
                            recordsPerPage={recordsPerPage}
                            handleRecordsChange={handleRecordsChange}
                        />
                    </center>
                </div>
            </>
        </>
    );
};

export default Manifest;
