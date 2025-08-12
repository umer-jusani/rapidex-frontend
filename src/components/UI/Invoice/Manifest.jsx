"use client";

import React, { useEffect, useRef, useState } from "react";
import Table from "@/components/generic/table/table";
import { getInvoiceApi } from "@/app/api/tracking/trackingApi";
import PaginationControls from "@/components/generic/Paginator/PaginationControls";

import InputField from "@/components/generic/form/InputField";

import Link from "next/link";
import { baseURL } from "../../../../config";

import { cancelableGet } from "@/utils/cancelableGet";
import { invoiceTableHeaders } from "@/dummy-data/invoice/invoice";
import { exportMinifiedApi } from "@/app/api/invoice/invoiceApi";
import UIButton from "@/shared/pure-components/button/button";

const ManifestSection = ({ userPermissions }) => {

    const [manifestData, setManifestData] = useState([]);
    const [links, setLinks] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortColumn, setSortColumn] = useState("id");
    const [orderBy, setOrderBy] = useState("desc");
    const [recordsPerPage, setRecordsPerPage] = useState(10);
    const [selectedTrackingID, setSelectedTrackingID] = useState([]);
    const [buttonLoader, setButtonLoader] = useState(false);

    // Get selected tracking IDs from URL parameters
    const getSelectedTrackingIDsFromURL = () => {
        if (typeof window !== 'undefined') {
            const urlParams = new URLSearchParams(window.location.search);
            const selectedTrackingIDs = urlParams.get('selectedTrackingIDs');
            return selectedTrackingIDs ? JSON.parse(selectedTrackingIDs) : [];
        }
        return [];
    };

    // Get selected tracking IDs from URL
    const [selectedTrackingIDsFromURL] = useState(getSelectedTrackingIDsFromURL());
    const [carrierOptions, setCarrierOptions] = useState([]);
    const [serviceOptions, setServiceOptions] = useState([]);
    const [countryOptions, setCountryOptions] = useState([]);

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

    const retrieveManifest = async () => {
        const paramLists = {
            selectedTrackingIDs: JSON.stringify(selectedTrackingIDsFromURL)
        };

        console.log("🚀 ~ retrieveManifest ~ paramLists:", paramLists);

        setLoader((prev) => ({ ...prev, tableLoader: true }));
        const response = await getInvoiceApi(paramLists);
        setManifestData(response?.data?.data);
        setLinks(response?.data?.links);
        setLoader((prev) => ({ ...prev, tableLoader: false }));
    };

    useEffect(() => {
        setLoader((prev) => ({ ...prev, tableLoader: true }));
        retrieveManifest();
    }, [recordsPerPage, currentPage]);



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
        setButtonLoader(true);
        const response = await exportMinifiedApi(manifestData?.map(item => item.tracking_id));
         setButtonLoader(false);
    }

    return (
        <>
            <div className="card mt-5 p-4">
                <div className="row">
                    <div className="col-md-6">
                        <h4 className="mb-0">Manifest</h4>
                        {selectedTrackingIDsFromURL.length > 0 && (
                            <small className="text-muted">
                                Showing {selectedTrackingIDsFromURL.length} selected invoice(s)
                            </small>
                        )}
                    </div>
                    <div className="col-md-12 d-flex justify-content-end">
                        {userPermissions?.includes("Generate PDF") ? (
                            <UIButton
                                isLoading={buttonLoader}
                                callback={exportMinified}
                            // title="Export"
                            // style={{ marginLeft: "8px" }}
                            // variant="primary"
                            >
                                Export
                            </UIButton>
                        ) : null}
                    </div>


                </div>

                <Table
                    tableHeading={"Manifest Data"}
                    selectedTab={{ name: "Basic" }}
                    loader={loader.tableLoader}
                    carrierOptions={carrierOptions}
                    serviceOptions={serviceOptions}
                    countryOptions={countryOptions}
                    headers={invoiceTableHeaders?.filter((header => header?.section?.includes("basic") && header.name !== "Action" && header.name !== "Select"))}
                    data={manifestData}
                    page={"manifest"}
                    actionButtons={actionButtons}
                    setSelectedTracking={setSelectedTrackingID}
                    selectedTrackingID={selectedTrackingID}
                    currentFilters={{}}
                    isShowFilter={false}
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
    );
};

export default ManifestSection;
