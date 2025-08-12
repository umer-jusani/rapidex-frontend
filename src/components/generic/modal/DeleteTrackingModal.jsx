import { DeleteTrackingApi } from "@/app/api/tracking/trackingApi";
import React from "react";

const DeleteTrackingModal = ({
  progress,
  retrieveTracking,
  setSelectedTrackingID,
  selectedTrackingID,
  onClose,
  onConfirm,
}) => {
  const handleRemoveTrackingID = (id) => {
    setSelectedTrackingID((prev) =>
      prev.filter((trackingId) => trackingId !== id)
    );
  };
  const handleDelete = async () => {
    await DeleteTrackingApi(selectedTrackingID, progress);
    retrieveTracking();
    onConfirm();
  };
  return (
    <div className="modal show d-block" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Confirm Delete</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
              Are you sure you want to delete this trackinID?
              <div className="row">
                {selectedTrackingID.map((id, index) => (
                  <span
                    key={index}
                    className="badge rounded-pill bg-primary me-1 d-inline-flex align-items-center"
                    style={{ maxWidth: "fit-content" }}
                  >
                    {id}
                    <button
                      type="button"
                      className="btn-close btn-close-white btn-sm ms-2"
                      aria-label="Remove"
                      onClick={() => handleRemoveTrackingID(id)}
                      style={{ fontSize: "0.8rem" }}
                    ></button>
                  </span>
                ))}
              </div>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteTrackingModal;
