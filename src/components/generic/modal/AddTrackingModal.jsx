// File: components/generic/modal/AddTrackingModal.js
import React, { useState, useEffect } from "react";
import "./add-tracking-modal.css";
import { storeTrackingApi } from "@/app/api/tracking/trackingApi";
import {
  trackConstant,
  trackDynamicConstant,
} from "@/constants/tracking/tracking";
import InputField from "../form/InputField";

const AddTrackingModal = ({
  selectedTrackingID,
  setSelectedTrackingID,
  currentProgress,
  progressLists,
  countrieslists,
  steps,
  onClose,
  retrieveTracking,
  dynamicTracking,
}) => {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState(
    dynamicTracking ? trackDynamicConstant : trackConstant
  );
  const [loader, setLoader] = useState(false);

  const retrieveDropDowns = async () => {
    try {
      if (dynamicTracking) {
        setFormData((prevData) => ({
          ...prevData,
          track: {
            ...prevData.track,
            steps: {
              ...prevData.track.steps,
              options: steps,
            },
          },
        }));

        return;
      }
      setFormData((prevData) => ({
        ...prevData,
        track: {
          ...prevData.track,
          country: {
            ...prevData.track.country,
            options: countrieslists,
          },
          progress: {
            ...prevData.track.progress,
            options: progressLists,
          },
        },
      }));
    } catch (error) {
      console.error("Error fetching dropdowns:", error);
    }
  };

  const handleInputChange = (section, field, value) => {
    setFormData((prevState) => ({
      ...prevState,
      [section]: {
        ...prevState[section],
        [field]: {
          ...prevState[section][field],
          value,
        },
      },
    }));
  };

 
  const handleRemoveTrackingID = (id) => {
    setSelectedTrackingID((prev) => prev.filter((track) => track !== id));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoader(true);

    const trackingPayload = {
      tracking: selectedTrackingID,
      step: formData?.track?.steps?.value,
      flight_date: formData?.track?.flightDate?.value,
      flight_number: formData?.track?.flightNumber?.value,
    };

    try {
      await storeTrackingApi(trackingPayload);
      await retrieveTracking();
      onClose();
      setSelectedTrackingID([]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoader(false);
    }
    
  };

  useEffect(() => {
    retrieveDropDowns();
  }, [countrieslists, progressLists, steps]);

  return (
    <div className="modal show d-block" tabIndex="-1">
      <div className="modal-dialog modal-lg">
        <div className="modal-content shadow">
          <form
            onSubmit={handleSubmit}
            onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
          >
            <div className="modal-header bg-light border-bottom">
              <h5 className="modal-title">Update Tracking Status</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              ></button>
            </div>
            <div className="modal-body">
              {selectedTrackingID.length > 0 && (
                <div>
                  <label className="form-label selected_tracking">
                    Selected Tracking IDs
                  </label>
                  <div className="d-flex selected-tracking-main flex-wrap gap-2">
                    {selectedTrackingID.map((id, index) => (
                      <span
                        key={index}
                        className="badge tracking-badge rounded-pill bg-primary position-relative py-2"
                      >
                        <i className="bi bi-upc"></i>
                        {id}
                        <button
                          type="button"
                          className="btn-close btn-close-white btn-sm position-absolute"
                          style={{ top: "5px", right: "-4px" }}
                          aria-label="Remove"
                          onClick={() => handleRemoveTrackingID(id)}
                        ></button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {formData &&
                Object.entries(formData).map(([sectionName, sectionFields]) => (
                  <div key={sectionName} className="mb-4">
                    <div className="card border-0 shadow-sm p-3">
                      <div className="row">
                        {Object.entries(sectionFields).map(
                          ([fieldName, fieldData]) => (
                            <InputField
                              key={`${sectionName}-${fieldName}`}
                              label={fieldName.replace(/([A-Z])/g, " $1")}
                              type={fieldData.type}
                              value={fieldData.value}
                              setValue={(value) =>
                                handleInputChange(sectionName, fieldName, value)
                              }
                              options={fieldData.options || []}
                              readOnly={fieldData.readonly}
                              error={
                                errors[
                                  `${sectionName}.${fieldData.frontend_field}`
                                ]
                              }
                            />
                          )
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
            <div className="modal-footer bg-light border-top">
              <button
                type="button"
                className="btn btn-text btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-text text-white"
                style={{ background: "#ff663f" }}
                disabled={loader}
              >
                {loader ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                      aria-hidden="true"
                    ></span>
                    Saving...
                  </>
                ) : (
                  "Save"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTrackingModal;
