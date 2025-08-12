// File: components/tracking/ProgressFilters.js
import React from "react";
import Loader from "@/components/generic/loader/loader";

const ProgressFilters = ({ progressList, loader, selectedId, onSelect }) => {
  if (loader) return <Loader />;

  return (
    <div className="row mt-3 container-fluid">
      {progressList?.map((item) => (
        <div
          key={item.id}
          className="col-md-12"
          onClick={() => onSelect(item.id)}
        >
          <div
            className="mt-2"
            style={getStyle(item.id === selectedId)}
          >
            <div
              style={{
                maxWidth: "800px",
                textOverflow: "ellipsis",
                overflow: "hidden",
                whiteSpace: "nowrap",
              }}
              title={item.name}
            >
              {item.name}
            </div>
            <span className="badge badge-success badge-pill" style={getBadgeStyle(item.id === selectedId)}>
              {item.tracking_count}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

const getStyle = (isActive) => ({
  border: "1px solid black",
  borderRadius: "5px",
  fontSize: "12px",
  backgroundColor: isActive ? "#ff663f" : "white",
  cursor: "pointer",
  display: "flex",
  padding: "10px 5px",
  justifyContent: "space-between",
});

const getBadgeStyle = (isActive) => ({
  backgroundColor: isActive ? "#320B3D" : "#ff663f",
  float: "right",
  maxHeight: "fit-content",
});

export default ProgressFilters;