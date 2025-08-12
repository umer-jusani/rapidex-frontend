import React, { useEffect, useState } from "react";
import "./table.css";
import Dropdown from 'react-bootstrap/Dropdown';
import Loader from "../loader/loader";
import { Form } from "react-bootstrap";
import CustomDatePicker from "../form/CustomDatePicker";
import { cancelableGet } from "@/utils/cancelableGet";
import apiClient from "@/app/api/apiClient";
import { useToast } from "@/context/ToastContext";
import MultiSelectDropdown from "../form/multi-select-dropdown/MultiSelectDropdown";
import UIButton from "@/shared/pure-components/button/button";

const Table = ({
  tableHeading,
  selectedTab,
  headers,
  data = [],
  page,
  carrierOptions,
  serviceOptions = [],
  countryOptions = [],
  actionButtons,
  setSelectedTracking,
  ColumnFilters,
  loader,
  currentFilters = {},
  isShowFilter = true,
  selectedTrackingID = [],
}) => {
  const { showToast } = useToast();


  const handleSelectAll = () => {
    const newSelection = selectedTrackingID.length === data.length
      ? []
      : data.map((row) => row.tracking_id);
    setSelectedTracking(newSelection);
  };

  const handleCheckboxChange = (trackingId) => {
    const newSelection = selectedTrackingID.includes(trackingId)
      ? selectedTrackingID.filter((id) => id !== trackingId)
      : [...selectedTrackingID, trackingId];
    setSelectedTracking(newSelection);
  };

  useEffect(() => {
    // Reset selected tracking when data changes
    setSelectedTracking([]);
  }, [data]);

  const calculateFieldValue = (formula, row) => {
    const operations = formula.split(/(\+|\-)/);
    let result = 0;
    let currentOperation = "+";

    operations.forEach((part) => {
      const trimmed = part.trim();
      if (trimmed === "+" || trimmed === "-") {
        currentOperation = trimmed;
      } else {
        const value = trimmed
          .split(".")
          .reduce(
            (acc, key) => (acc && acc[key] !== undefined ? acc[key] : 0),
            row
          );
        result +=
          currentOperation === "+" ? Number(value) || 0 : -(Number(value) || 0);
      }
    });

    return result;
  };

  const LabelStatusCell = ({ isLabelGenerated }) => {
    console.log("🚀 ~ LabelStatusCell ~ isLabelGenerated:", isLabelGenerated)
    if (isLabelGenerated) {
      return (
        <span className="badge bg-success text-white px-2 py-1">
          <i className="bi bi-check-circle me-1"></i>
          Generated
        </span>
      );
    } else {
      return (
        <span className="badge bg-danger text-white px-2 py-1">
          <i className="bi bi-x-circle me-1"></i>
          Not Generated
        </span>
      );
    }
  };

  const ReceiverDetailStatusCell = ({ isReceiverDetailFilled }) => {
    if (isReceiverDetailFilled) {
      return (
        <span className="badge bg-info text-white px-2 py-1">
          <i className="bi bi-person-check me-1"></i>
          Filled
        </span>
      );
    } else {
      return (
        <span className="badge bg-warning text-white px-2 py-1">
          <i className="bi bi-person-x me-1"></i>
          Not Filled
        </span>
      );
    }
  };

  const TrackingIdCell = ({ trackingId }) => {
    if (trackingId && trackingId.toString().startsWith("TEMP-")) {
      return (
        <span className="badge bg-warning text-white px-2 py-1">
          <i className="bi bi-exclamation-triangle me-1"></i>
          Not Generated
        </span>
      );
    }

    return <span style={{ cursor: "pointer" }} onClick={() => {
      window.open(`https://rapidexpress.pk/tracking?trackingId=${trackingId}`, "_blank");
    }}>{trackingId || ""}</span>;
  };

  const updateCarrier = async (updateId, rowId) => {
    if (updateId === rowId) return;

    try {
      const response = await apiClient.post(`/api/invoice/update-carrier/${rowId}`, {
        carrier_id: carrierOptions.find(carrier => carrier.name === updateId).id,
      });
      showToast("Carrier updated successfully!", "success");
      console.log("🚀 ~ Table ~ response:", response)
      return response;

    } catch (error) {
      console.log("🚀 ~ Table ~ error:", error)
      showToast("Failed to update carrier. Please try again.", "error");
    }
  };

  // Generic function to get filter value for multi-select
  const getMultiSelectFilterValue = (filterKey, options) => {
    const filterValue = currentFilters[filterKey];
    if (!filterValue) return [];

    // If it's already an array of objects with id and name
    if (Array.isArray(filterValue)) {
      return filterValue.map(item => {
        if (typeof item === 'object' && item.id && item.name) {
          return item;
        }
        // If it's just an ID, find the object
        const itemObj = options.find(c => c.id === item);
        return itemObj || { id: item, name: `${filterKey} ${item}` };
      });
    }

    // If it's a string, find the object
    if (typeof filterValue === 'string') {
      const item = options.find(c => c.name === filterValue);
      return item ? [item] : [];
    }

    return [];
  };

  // Generic function to handle multi-select filter change
  const handleMultiSelectFilterChange = (selectedItems, filterKey) => {
    console.log(`🚀 ~ handle${filterKey}FilterChange ~ selectedItems:`, selectedItems)
    // Convert to the format expected by your API
    const itemIds = selectedItems.map(item => item.id);
    ColumnFilters(itemIds, filterKey);
  };

  // Clear all active filters
  const clearAllFilters = () => {
    Object.keys(currentFilters).forEach(filterKey => {
      if (['carrier', 'service', 'country'].includes(filterKey)) {
        ColumnFilters([], filterKey);
      } else {
        ColumnFilters("", filterKey);
      }
    });
  };

  // Generic function to get filter count for badge display
  const getMultiSelectFilterCount = (filterKey) => {
    const filterValue = currentFilters[filterKey];
    if (Array.isArray(filterValue)) {
      return filterValue.length;
    }
    return filterValue ? 1 : 0;
  };

  return (
    <div className="table-container mt-3">
      <div className="d-flex justify-content-between align-items-center m-2">
        {isShowFilter && (
          <div className="d-flex gap-2">
              {/* <button
                type="button"
                className="btn btn-primary"
                onClick={clearAllFilters}
                title="Clear all filters"
              >
                <i className="bi bi-funnel-x me-1"></i>
                Clear All Filters
            </button> */}
            <UIButton
              callback={clearAllFilters}
              size="medium"
              startIcon={<i className="bi bi-funnel-x me-1"></i>}
            >
              Clear All Filters
            </UIButton>
          </div>
        )}
      </div>
      <div className="data-table" style={{ overflowX: "auto", width: "100%" }}>
        <table className="table table-striped" style={{ minHeight: "400px", width: "100%", minWidth: "800px" }}>
          <thead className="custom-thead">
            <tr>
              {headers?.map((header, index) => (
                <th key={index} scope="col">
                  {header.filter?.filterNodeName === "multi-select" ? (
                    <>
                      <Dropdown>
                        <Dropdown.Toggle variant="" id="dropdown-basic" className="filter-dropdown-toggle">
                          {header.name}
                          <i className={`bi ${getMultiSelectFilterCount(header?.filter?.key) > 0 ? 'bi-funnel-fill text-primary' : 'bi-funnel'} ms-1`}></i>
                          {getMultiSelectFilterCount(header?.filter?.key) > 0 && (
                            <span className="selected-count-badge">
                              {getMultiSelectFilterCount(header?.filter?.key)}
                            </span>
                          )}
                        </Dropdown.Toggle>
                        {isShowFilter && (
                          <Dropdown.Menu className="filter-dropdown-menu carrier-multi-select-menu">
                            <div className="filter-input-container border-2">
                              <MultiSelectDropdown
                                options={header?.filter?.key === "carrier" ? carrierOptions : header?.filter?.key === "service" ? serviceOptions : countryOptions || []}
                                value={getMultiSelectFilterValue(header?.filter?.key, header?.filter?.key === "carrier" ? carrierOptions : header?.filter?.key === "service" ? serviceOptions : countryOptions || [])}
                                onChange={(selectedItems) => handleMultiSelectFilterChange(selectedItems, header?.filter?.key)}
                                placeholder={`Select ${header?.filter?.key}s...`}
                                searchPlaceholder={`Search ${header?.filter?.key}s...`}
                                className="carrier-multi-select"
                                showApplyButton={true}
                                applyButtonText="Apply Filter"
                                cancelButtonText="Cancel"
                              />
                            </div>
                          </Dropdown.Menu>
                        )}
                      </Dropdown>
                    </>
                  ) : header.filter?.filterNodeName === "input" ? (
                    <>
                      <Dropdown>
                        <Dropdown.Toggle variant="" id="dropdown-basic" className="filter-dropdown-toggle">
                          {header.name}
                          <i className={`bi ${currentFilters[header?.filter?.key] ? 'bi-funnel-fill text-primary' : 'bi-funnel'} ms-1`}></i>
                        </Dropdown.Toggle>
                        {isShowFilter && (
                          <Dropdown.Menu className="filter-dropdown-menu">
                            <div className="filter-input-container">
                              <div className="filter-input-wrapper">
                                <i className="bi bi-search filter-search-icon"></i>
                                <Form.Control
                                  type="text"
                                  id="myInput"
                                  placeholder="Search..."
                                  className="filter-input-field"
                                  value={currentFilters[header?.filter?.key] || ""}
                                  onChange={(e) => ColumnFilters(e?.target?.value, header?.filter?.key)}
                                />
                                <button
                                  type="button"
                                  className="filter-clear-btn"
                                  onClick={() => ColumnFilters("", header?.filter?.key)}
                                  title="Clear filter"
                                >
                                  <i className="bi bi-x"></i>
                                </button>
                              </div>
                            </div>
                          </Dropdown.Menu>
                        )}
                      </Dropdown>
                    </>
                  ) : header.filter?.filterNodeName === "select" ? (
                    <Dropdown>
                      <Dropdown.Toggle variant="" id="dropdown-basic" className="filter-dropdown-toggle">
                        {header.name}
                        <i className={`bi ${currentFilters[header?.filter?.key] ? 'bi-chevron-down-fill text-primary' : 'bi-chevron-down'} ms-1`}></i>
                        {currentFilters[header?.filter?.key] && isShowFilter && (
                          <button
                            type="button"
                            className="filter-clear-btn"
                            onClick={() => ColumnFilters("", header?.filter?.key)}
                            title="Clear filter"
                          >
                            <i className="bi bi-x"></i>
                          </button>
                        )}
                      </Dropdown.Toggle>
                      {header?.filter?.isFilter && isShowFilter ? (
                        <Dropdown.Menu>
                          {header?.filter?.options?.map((ele, index) => (
                            <Dropdown.Item
                              style={{ fontSize: "14px" }}
                              className={`${currentFilters[header?.filter?.key] === ele?.value ? 'active text-white' : ''}`}
                              key={index}
                              href={`#/action-${index + 1}`}
                              onClick={() => ColumnFilters(ele?.value, header?.filter?.key)}
                            >
                              {ele.label || `Option ${index + 1}`}
                            </Dropdown.Item>
                          ))}
                        </Dropdown.Menu>
                      ) : null}
                    </Dropdown>
                  ) : header.filter?.filterNodeName === "datepicker" ? (
                    <>
                      <Dropdown>
                        <Dropdown.Toggle variant="" id="dropdown-basic" className="filter-dropdown-toggle">
                          {header.name}
                          <i className={`bi ${currentFilters[header?.filter?.key] ? 'bi-calendar-event-fill text-primary' : 'bi-calendar-event'} ms-1`}></i>
                        </Dropdown.Toggle>
                        {isShowFilter && (
                          <Dropdown.Menu className="filter-dropdown-menu date-filter-menu">
                            <div className="filter-input-container">
                              <div className="date-filter-wrapper">
                                <div className="date-filter-section">
                                  <label className="date-filter-label">Select Date:</label>
                                  <CustomDatePicker
                                    selected={currentFilters[header?.filter?.key]}
                                    onChange={(date) => {
                                      if (date) {
                                        const formattedDate = date.toISOString().split('T')[0]; // Format as yyyy-MM-dd
                                        ColumnFilters(formattedDate, header?.filter?.key);
                                      } else {
                                        ColumnFilters("", header?.filter?.key);
                                      }
                                    }}
                                  />
                                </div>
                                <div className="date-filter-actions">
                                  <button
                                    type="button"
                                    className="date-filter-clear-btn"
                                    onClick={() => ColumnFilters("", header?.filter?.key)}
                                    title="Clear date filter"
                                  >
                                    <i className="bi bi-x-circle me-1"></i>
                                    Clear Filter
                                  </button>
                                </div>
                              </div>
                            </div>
                          </Dropdown.Menu>
                        )}
                      </Dropdown>
                    </>
                  ) : header.name === "Select" ? (
                    <>
                      <input
                        type="checkbox"
                        disabled={false}
                        checked={
                          selectedTrackingID.length === data.length &&
                          data.length > 0
                        }
                        onChange={handleSelectAll}
                      />
                      <span> </span>
                    </>
                  ) : (
                    <Dropdown>
                      <Dropdown.Toggle variant="" id="dropdown-basic" className="filter-dropdown-toggle mx-auto">
                        {header.name}
                      </Dropdown.Toggle>
                    </Dropdown>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loader ? (
              <tr>
                <td colSpan={headers?.length} style={{ textAlign: "center", padding: "40px" }}>
                  <Loader />
                </td>
              </tr>
            ) : data.length > 0 ? (
              data.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {headers?.map((header, colIndex) => {
                    if (!header.db_field) return <td key={colIndex}></td>;

                    let value = "";
                    if (
                      header?.db_field?.includes("+") ||
                      header?.db_field?.includes("-")
                    ) {
                      value = calculateFieldValue(header.db_field, row);
                    } else {
                      const dbField = header.db_field.split(".");
                      value =
                        dbField.length > 1
                          ? dbField.reduce((acc, key) => acc && acc[key], row)
                          : row[dbField[0]];
                    }
                    return (
                      <td key={colIndex}>
                        {header.name === "Action" ? (
                          <div className="action-buttons">
                            <Dropdown className="action-dropdown">
                              <Dropdown.Toggle variant="" id="dropdown-basic" className="filter-dropdown-toggle mx-auto">
                                Actions
                              </Dropdown.Toggle>
                              <Dropdown.Menu className="action-dropdown-menu" style={{ minWidth: "120px" }}>
                                {actionButtons.map(
                                  (button, index) =>
                                    button.condition && (
                                      <Dropdown.Item key={index} className="m-auto text-center">
                                        {button.component(row)}
                                      </Dropdown.Item>
                                    )
                                )}
                              </Dropdown.Menu>
                            </Dropdown>
                            {/* {actionButtons.map(
                            (button, index) =>
                              button.condition && (
                                <button key={index} className="btn btn-sm">
                                  {button.component(row)}
                                </button>
                              )
                          )} */}
                          </div>
                        ) : header.name === "Select" ? (
                          <input
                            type="checkbox"
                            checked={selectedTrackingID.includes(value)}
                            onChange={() => handleCheckboxChange(value)}
                            disabled={!row.is_label_generated}
                            title={!row.is_label_generated ? "Label not generated yet" : ""}
                          />
                        ) : header.db_field === "tracking_id" ? (
                          <TrackingIdCell trackingId={value} />
                        ) : header.db_field === "is_label_generated" ? (
                          <LabelStatusCell isLabelGenerated={value} />
                        ) : header.db_field === "is_receiver_detail_filled" ? (
                          <ReceiverDetailStatusCell isReceiverDetailFilled={value} />
                        ) : header.db_field === "shipper_info.invoice_carrier.name" ? (
                          <CarrierNameCell
                            carrierName={value}
                            carrierOptions={carrierOptions}
                            updateCarrier={updateCarrier}
                            rowId={row.id}
                            isShowFilter={isShowFilter}
                          />
                        ) : (
                          value || "-"
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={headers?.length} style={{ textAlign: "center" }}>
                  No data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;

const CarrierNameCell = ({ carrierName, rowId, carrierOptions, updateCarrier, isShowFilter }) => {
  const [carrier, setCarrier] = useState(carrierName);
  const [isLoading, setIsLoading] = useState(false);
  const [localCarrierOptions, setLocalCarrierOptions] = useState(carrierOptions || []);

  useEffect(() => {
    if (!carrierOptions || carrierOptions.length === 0) {
      let isMounted = true;
      let cancelToken;

      async function fetchCouriers() {
        try {
          setIsLoading(true);
          const { cancel, promise, data } = await cancelableGet("courier", "/api/dropdowns?models[]=Carrier");
          cancelToken = cancel;
          if (isMounted && data) {
            setLocalCarrierOptions(data.carriers || []);
          }
        } catch (error) {
          console.error("Error fetching carriers:", error);
        } finally {
          if (isMounted) {
            setIsLoading(false);
          }
        }
      }

      fetchCouriers();

      return () => {
        isMounted = false;
        if (cancelToken) cancelToken();
      };
    }
  }, [carrierOptions]);

  const availableOptions = carrierOptions && carrierOptions.length > 0 ? carrierOptions : localCarrierOptions;

  return (
    isLoading ? (
      <div className="text-center">
        <Loader />
      </div>
    ) : isShowFilter ? (
      <select
        className="form-select form-select-sm"
        value={carrier || carrierName || ""}
        onChange={async (e) => {
          const newCarrierName = e.target.value;
          if (newCarrierName) {
            try {
              await updateCarrier(newCarrierName, rowId);
              setCarrier(newCarrierName);
            } catch (error) {
              // Error is already handled in updateCarrier function
            }
          } else {
            setCarrier(newCarrierName);
          }
        }}
        style={{ minWidth: "120px" }}
      >
        {availableOptions?.map((carrier, index) => (
          <option key={carrier.id || index} value={carrier.name}>
            {carrier.name}
          </option>
        ))}
      </select>
    ) : (
      <span>{carrier || carrierName || ""}</span>
    )
  );
};