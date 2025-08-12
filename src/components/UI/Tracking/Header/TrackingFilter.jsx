// File: components/tracking/TrackingFilters.js
import React from "react";

const TrackingFilters = ({ filters, setFilters, onFilterApply, onReset }) => {
  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearBtnStyle = {
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    border: "none",
    position: "absolute",
  };

  const renderInput = (label, key, type = "text") => (
    <div className="col-md-4 position-relative">
      <label className="form-label">{label}</label>
      <div className="input-group">
        <input
          type={type}
          className="form-control"
          value={filters[key]}
          onChange={(e) => updateFilter(key, e.target.value)}
        />
        {filters[key] && (
          <button
            type="button"
            className="btn btn-sm"
            style={clearBtnStyle}
            onClick={() => updateFilter(key, "")}
          >
            &times;
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="row container-fluid">
      <div className="filter-container">
        <div className="row mb-3">
          {renderInput("Date", "date", "date")}
          {renderInput("Flight No", "flightNo")}
          {renderInput("Tracking ID", "trackingId")}
          {renderInput("Shipper Reference", "shipperReference")}
          {renderInput("Receiver Name", "receiverName")}
          {renderInput("Forwarding", "forwarding")}
          {renderInput("Flight Date", "flightDate", "date")}
          {renderInput("Destination", "destination")}

          <div className="col-md-4 position-relative">
            <label className="form-label">Carrier</label>
            <select
              className="form-control"
              value={filters.carrier}
              onChange={(e) => updateFilter("carrier", e.target.value)}
            >
              <option value="">Select Carrier</option>
              {[
                "DPD",
                "Aramex",
                "UPS Economy",
                "Skynet",
                "Fedex Express",
                "DHL Express",
                "Fedex Economy",
                "DHL Economy",
                "UPS Express",
                "Parcel Force",
              ].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {filters.carrier && (
              <button
                type="button"
                className="btn btn-sm"
                style={{ ...clearBtnStyle, top: "70%" }}
                onClick={() => updateFilter("carrier", "")}
              >
                &times;
              </button>
            )}
          </div>

          <div className="col-md-4 position-relative">
            <label className="form-label">Services</label>
            <select
              className="form-control"
              value={filters.services}
              onChange={(e) => updateFilter("services", e.target.value)}
            >
              <option value="">Select Services</option>
              <option value="1">Express</option>
              <option value="2">Saver</option>
              <option value="3">Economy</option>
              <option value="4">Economy Plus</option>
              <option value="5">Smart</option>
              <option value="6">Value</option>
            </select>
          </div>

          <div className="col-md-12 mt-3">
            <button
              className="btn btn-success me-2"
              onClick={onFilterApply}
            >
              Filter
            </button>
            <button className="btn btn-secondary" onClick={onReset}>
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackingFilters;