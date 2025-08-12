import React, { useEffect, useState } from "react";
import "./table.css";
import Loader from "../loader/loader";

const Table = ({
  tableHeading,
  headers,
  data,
  setSelectedTracking,
  loader,
}) => {
  const [selectedTrackingID, setSelectedTrackingID] = useState([]);

  // Handle "Select All" functionality
  const handleSelectAll = () => {
    if (selectedTrackingID.length === data.length) {
      // If all rows are selected, unselect all
      setSelectedTrackingID([]);
    } else {
      // Select all rows (use the first column values as IDs)
      const allIds = data.map((row) => row[0]);
      setSelectedTrackingID(allIds);
    }
  };

  // Handle individual checkbox change
  const handleCheckboxChange = (trackingId) => {
    setSelectedTrackingID((prev) =>
      prev.includes(trackingId)
        ? prev.filter((id) => id !== trackingId)
        : [...prev, trackingId]
    );
  };

  // Update the parent component with selected IDs
  useEffect(() => {
    setSelectedTracking(selectedTrackingID);
  }, [selectedTrackingID]);

  // Display a loader if the `loader` prop is true
  if (loader) {
    return <Loader />;
  }

  return (
    <div className="table-container">
      <h5 className="heading m-2">
        {/* <i className="bi bi-truck me-2"></i> */}
        {tableHeading}
      </h5>
      <table className="table table-striped">
        <thead className="custom-thead">
          <tr>
            {headers.map((header, index) =>
              index === 0 ? (
                <th className="custom-thead" key={index} scope="col">
                  <input
                    type="checkbox"
                    checked={
                      selectedTrackingID.length === data.length &&
                      data.length > 0
                    }
                    onChange={handleSelectAll}
                  />
                  <span>{" "}{header}</span>
                </th>
              ) : (
                <th className="custom-thead" key={index} scope="col">
                  {header}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody>
          {data?.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row?.map((rowCell, rowCellIndex) =>
                rowCellIndex === 0 ? (
                  <td key={rowCellIndex}>
                    <input
                      type="checkbox"
                      checked={selectedTrackingID.includes(rowCell)}
                      onChange={() => handleCheckboxChange(rowCell)}
                    />
                  </td>
                ) : (
                  <td key={rowCellIndex}>{rowCell}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
