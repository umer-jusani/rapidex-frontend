"use client";

import React, { useEffect, useState } from "react";
import Table from "@/components/generic/table/table";
import PaginationControls from "@/components/generic/Paginator/PaginationControls";
import UploadFileModal from "@/components/generic/modal/UploadFileModal";
import AddTrackingModal from "@/components/generic/modal/AddTrackingModal";
import DeleteTrackingModal from "@/components/generic/modal/DeleteTrackingModal";
import Loader from "@/components/generic/loader/loader";
import {
  getCountriesApi,
  getPathStepApi,
  getProgressApi,
  getStepsApi,
  getTrackingApi,
} from "@/app/api/tracking/trackingApi";
import apiClient from "@/app/api/apiClient";
import { trackingTableHeaders } from "@/dummy-data/tracking";
import Link from "next/link";
import HeaderButtons from "./Header/Header";
import ProgressFilters from "./Header/Progress";
import TrackingFilters from "./Header/TrackingFilter";
import {
  loaderConstants,
  paginationConstants,
  trackingConstant,
  trackingFilterConstant,
  trackingLists,
  trackingListsConstant,
  uiStateConstants,
} from "@/constants/tracking/page/list";
import CustomPathGneration from "./CustomPathGeneration/CustomPathGneration";
import AddTrackingDelayModal from "@/components/generic/modal/AddTrackingDelayModal";
import AddEndTrackingDelayModal from "@/components/generic/modal/AddEndTrackingDelayModal";
import { retrievePathApi } from "@/app/api/tracking/path/pathApi";
import TrackingPreviewModal from "@/components/generic/modal/TrackingPreviewModal";

const TrackingSection = ({ userPermissions }) => {
  // UI State
  const [uiState, setUiState] = useState(uiStateConstants);
  // Loaders
  const [loader, setLoader] = useState(loaderConstants);
  const [fileUploadLoading, setFileUploadLoading] = useState(false);
  // Pagination
  const [pagination, setPagination] = useState(paginationConstants);
  // Data
  const [dataState, setDataState] = useState(trackingListsConstant);
  // Tracking
  const [trackingState, setTrackingState] = useState(trackingConstant);
  // Filters
  const [filters, setFilters] = useState(trackingFilterConstant);
  const [isFilterPress, setIsFilterPress] = useState(false);
  // Custom Path
  const [customPath, setCustomPath] = useState([]);

  useEffect(() => {
    setTrackingState((prev) => ({ ...prev, selectedTrackingID: [] }));
  }, [dataState.data]);

  useEffect(() => {
    // retrieveProgress();
    setLoader((prev) => ({ ...prev, tableLoader: true }));
    retrieveTracking();
  }, [filters, pagination.recordsPerPage, pagination.currentPage, trackingState.progress]);

  useEffect(() => {
    retrieveCountries();
    retrieveProgress();
    retrieveSteps();
    retrievePath();
  }, []);

  const retrievePath = async () => {
    const response = await retrievePathApi();
    const formatted = response.data.map((card) => ({
      ...card,
      steps: card.steps || card.paths || [],
    }));
    setCustomPath(formatted);
  };
  const handleAddTracking = (newTracking) => {
    setDataState((prev) => ({ ...prev, data: [...prev.data, newTracking] }));
    setUiState((prev) => ({ ...prev, showAddModal: false }));
  };

  const retrieveProgress = async () => {
    const response = await getProgressApi();
    console.log("response234", response);
    setDataState((prev) => ({
      ...prev,
      progressList: response?.data?.progress,
    }));
    setLoader((prev) => ({ ...prev, progressLoader: false }));
  };

  const retrieveSpecificPath = async (id) => {
    const response = await getPathStepApi(id);
    setDataState((prev) => ({ ...prev, stepPath: response?.data?.stepPaths }));
    setLoader((prev) => ({ ...prev, progressLoader: false }));
  };

  const retrieveCountries = async () => {
    const response = await getCountriesApi();
    setDataState((prev) => ({ ...prev, countries: response?.data?.countries }));
  };

  const retrieveSteps = async () => {
    const response = await getStepsApi();
    setDataState((prev) => ({ ...prev, steps: response?.data?.steps }));
  };

  const retrieveTracking = async () => {
    try {
      console.log("retrieveTracking called with params:", {
        pagination,
        progress: trackingState.progress,
        filters,
      });
      const response = await getTrackingApi({
        ...pagination,
        progress: trackingState.progress,
        ...filters,
      });
      console.error("response", response);

      // await retrieveProgress();
      if (response?.data?.data) {
        setDataState((prev) => ({
          ...prev,
          data: response?.data?.data,
          links: response?.data?.links,
        }));
      }
      else {
        setDataState((prev) => ({ ...prev, data: [], links: [] }));
      }
    } catch (error) {
      return error.response?.data || { message: "An unknown error occurred." };
    }

    finally {
      setLoader((prev) => ({ ...prev, tableLoader: false }));
    }
  };

  const handleFilterChange = () => {
    setLoader((prev) => ({ ...prev, tableLoader: true }));
    retrieveTracking();
  };

  const handleDelete = () => {
    setDataState((prev) => ({
      ...prev,
      data: prev.data.filter((item) => item.id !== trackingState.deleteId),
    }));
    setUiState((prev) => ({ ...prev, showDeleteModal: false }));
    setTrackingState((prev) => ({ ...prev, deleteId: null }));
  };

  const handleRecordsChange = (e) =>
    setPagination((prev) => ({ ...prev, recordsPerPage: e.target.value }));

  const uploadFile = async (file, url) => {
    setFileUploadLoading(true);
    const formData = new FormData();
    formData.append("invoice-file", file, file.name);
    formData.append("name", file.name);

    await apiClient.post(url, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setLoader((prev) => ({ ...prev, tableLoader: false }));
    setUiState((prev) => ({ ...prev, isUploadModal: false }));
    setFileUploadLoading(false);
    retrieveTracking();
  };

  const decodeHtml = (html) => {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  };



  useEffect(() => {
    if (isFilterPress) {
      setLoader((prev) => ({ ...prev, tableLoader: true }));
      retrieveTracking();
      setIsFilterPress(false);
    }
  }, [isFilterPress]);

  const actionButtons = [
    {
      condition: userPermissions?.includes("Delete Tracking"),
      component: (row) => (
        <i
          className="bi bi-geo-alt-fill"
          onClick={() => {
            setUiState((prev) => ({ ...prev, showTrackingPreview: true }));
            console.log("row", row);
            setTrackingState((prev) => ({
              ...prev,
              selectedTrackingID: row.tracking_id,
            }));
          }}
        ></i>
      ),
    },
    {
      condition: userPermissions?.includes("Delete Tracking"),
      component: (row) => (
        <i
          className="bi bi-pencil-square"
          onClick={async () => {
            await retrieveSpecificPath(row.tracking_id);
            setUiState((prev) => ({ ...prev, showAddDelayModal: true }));
            setTrackingState((prev) => ({
              ...prev,
              selectedTrackingID: row.tracking_id,
            }));
          }}
        ></i>
      ),
    },
  ];

  return (
    <>
      <UploadFileModal
        isOpen={uiState.isUploadModal}
        setIsOpen={(val) =>
          setUiState((prev) => ({ ...prev, isUploadModal: val }))
        }
        loading={fileUploadLoading}
        cardTitles={[
          {
            title: "Flight",
            icon: <i className="bi bi-airplane" />,
            url: "api/upload/flight",
          },
        ]}
        uploadFile={uploadFile}
      />

      {trackingState.selectedTrackingID && uiState.showTrackingPreview && (
        <TrackingPreviewModal
          isOpen={uiState.showTrackingPreview}
          setIsOpen={(val) =>
            setUiState((prev) => ({ ...prev, showTrackingPreview: val }))
          }
          countries={dataState.countries}
          progressLists={dataState.progressList}
          loading={false}
          mainTrackingID={trackingState.selectedTrackingID} // Pass the first selected tracking ID
        />
      )}

      <div
        className="card d-flex justify-content-center p-3"
        style={{ overflowX: "hidden" }}
      >
        <center>
          <h5 className="heading mt-3 m-2">
            <HeaderButtons
              onAdd={() =>
                setUiState((prev) => ({ ...prev, showAddModal: true }))
              }
              // onAddDelay={() =>
              //   setUiState((prev) => ({ ...prev, showAddDelayModal: true }))
              // }
              onDelete={() =>
                setUiState((prev) => ({ ...prev, showDeleteModal: true }))
              }
              onEndTracking={() =>
                setUiState((prev) => ({ ...prev, onEndTracking: true }))
              }
              onUpload={() =>
                setUiState((prev) => ({ ...prev, isUploadModal: true }))
              }
              showPath={() =>
                setUiState((prev) => ({ ...prev, showLeftOffcanvas: true }))
              }
              toggleFilter={() =>
                setUiState((prev) => ({
                  ...prev,
                  showFilter: !prev.showFilter,
                }))
              }
              customPath={customPath}
              handleChange={(value) => {
                console.log("Selected Step:", value);
                setFilters((prev) => ({ ...prev, path: value?.id }));
                // retrieveSpecificPath(value?.id);
              }}
            />
          </h5>
        </center>

        <div
          className={`offcanvas offcanvas-end ${uiState.showProgressDrawer ? "show" : ""
            }`}
          style={{
            visibility: uiState.showProgressDrawer ? "visible" : "hidden",
            width: "400px",
          }}
        >
          <div className="offcanvas-header">
            <h5 className="offcanvas-title">Progress Filters</h5>
            <button
              type="button"
              className="btn-close text-reset"
              onClick={() =>
                setUiState((prev) => ({ ...prev, showProgressDrawer: false }))
              }
            ></button>
          </div>
          <div className="offcanvas-body">
            <ProgressFilters
              progressList={dataState.progressList}
              loader={loader.progressLoader}
              selectedId={trackingState.progress}
              onSelect={(id) => {
                setTrackingState((prev) => ({
                  ...prev,
                  progress: id,
                  selectedTrackingID: [],
                }));
                setUiState((prev) => ({ ...prev, showProgressDrawer: false }));
              }}
            />
          </div>
        </div>

        {uiState.showLeftOffcanvas && (
          <CustomPathGneration
            customPath={customPath}
            showCanvas={uiState.showLeftOffcanvas}
            progressList={dataState.progressList}
            loader={loader.progressLoader} // Fixed typo here
            selectedId={trackingState.progress}
            onSelect={(id) => {
              setTrackingState((prev) => ({
                ...prev,
                progress: id,
                selectedTrackingID: [],
              }));
              setUiState((prev) => ({ ...prev, showProgressDrawer: false }));
            }}
            closeCanvas={() => {
              setUiState((prev) => ({ ...prev, showLeftOffcanvas: false }));
            }} // Fixed syntax here
            retrievePath={retrievePath}
            setCustomPath={setCustomPath}
          />
        )}

        {uiState.showFilter && (
          <TrackingFilters
            filters={filters}
            setFilters={setFilters}
            onFilterApply={handleFilterChange}
            onReset={() => {
              setFilters({
                date: "",
                trackingId: "",
                shipperReference: "",
                receiverName: "",
                carrier: "",
                services: "",
                flightNo: "",
                forwarding: "",
                destination: "",
              });
              setIsFilterPress(true);
            }}
          />
        )}

        <div className="container">
          <PaginationControls
            links={dataState.links}
            decodeHtml={decodeHtml}
            fetchLeads={retrieveTracking}
            setCurrentPage={(page) =>
              setPagination((prev) => ({ ...prev, currentPage: page }))
            }
            recordsPerPage={pagination.recordsPerPage}
            handleRecordsChange={handleRecordsChange}
          />
        </div>

        <Table
          loader={loader.tableLoader}
          headers={trackingTableHeaders}
          data={dataState.data}
          actionButtons={actionButtons}
          onDelete={(id) => {
            setTrackingState((prev) => ({ ...prev, deleteId: id }));
            setUiState((prev) => ({ ...prev, showDeleteModal: true }));
          }}
          setSelectedTracking={(val) =>
            setTrackingState((prev) => ({ ...prev, selectedTrackingID: val }))
          }
        />
      </div>

      {uiState.showAddModal && (
        <AddTrackingModal
          selectedTrackingID={trackingState.selectedTrackingID}
          setSelectedTrackingID={(val) =>
            setTrackingState((prev) => ({ ...prev, selectedTrackingID: val }))
          }
          currentProgress={trackingState.progress}
          progressLists={dataState.progressList}
          countrieslists={dataState.countries}
          steps={dataState.steps}
          onClose={() =>
            setUiState((prev) => ({ ...prev, showAddModal: false }))
          }
          onAdd={handleAddTracking}
          retrieveTracking={retrieveTracking}
          dynamicTracking={true}
        />
      )}

      {uiState.showAddDelayModal && (
        <AddTrackingDelayModal
          selectedTrackingID={[trackingState.selectedTrackingID]}
          setSelectedTrackingID={(val) =>
            setTrackingState((prev) => ({ ...prev, selectedTrackingID: val }))
          }
          currentProgress={trackingState.progress}
          progressLists={dataState.progressList}
          progressLists23={dataState.stepPath}
          countrieslists={dataState.countries}
          steps={dataState.steps}
          onClose={() =>
            setUiState((prev) => ({ ...prev, showAddDelayModal: false }))
          }
          onAdd={handleAddTracking}
          retrieveTracking={retrieveTracking}
          dynamicTracking={true}
        />
      )}

      {uiState.onEndTracking && (
        <AddEndTrackingDelayModal
          selectedTrackingID={trackingState.selectedTrackingID}
          setSelectedTrackingID={(val) =>
            setTrackingState((prev) => ({ ...prev, selectedTrackingID: val }))
          }
          currentProgress={trackingState.progress}
          progressLists={dataState.progressList}
          countrieslists={dataState.countries}
          steps={dataState.steps}
          onClose={() =>
            setUiState((prev) => ({ ...prev, onEndTracking: false }))
          }
          onAdd={handleAddTracking}
          retrieveTracking={retrieveTracking}
          dynamicTracking={true}
        />
      )}

      {uiState.showDeleteModal && (
        <DeleteTrackingModal
          progress={trackingState.progress}
          retrieveTracking={retrieveTracking}
          selectedTrackingID={trackingState.selectedTrackingID}
          setSelectedTrackingID={(val) =>
            setTrackingState((prev) => ({ ...prev, selectedTrackingID: val }))
          }
          onClose={() =>
            setUiState((prev) => ({ ...prev, showDeleteModal: false }))
          }
          onConfirm={handleDelete}
        />
      )}
    </>
  );
};

export default TrackingSection;
