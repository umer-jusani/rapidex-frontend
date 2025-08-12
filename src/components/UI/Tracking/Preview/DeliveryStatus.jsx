import { useEffect, useState } from "react";
import "./DeliveryStatus.css";
import InputField from "@/components/generic/form/InputField";
import { updateDeliveryStatusApi, deleteDeliveryStatusApi, deleteSpecificTrackingApi } from "@/app/api/tracking/trackingApi";

const formatTime = (time) => {
  const [hours, minutes] = time.split(":");
  let hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;
  return `${hour}:${minutes} ${ampm}`;
};

const DeliveryStatus = ({
  mainTrackingID,
  countries,
  progressLists,
  trackHistory,
  retrieveTracking,
}) => {
  const [editableHistory, setEditableHistory] = useState([]);
  const [editingIndex, setEditingIndex] = useState(-1);

  console.log("progressLists:", progressLists);  
  console.log("countries:", countries);  
  useEffect(() => {
    const normalized = (trackHistory || []).map((item) => ({
      ...item,
      progresses:
        typeof item.progresses === "object" && item.progresses !== null
          ? item.progresses
          : { id: null, name: String(item.progresses || "") },
      countrys:
        typeof item.countrys === "object" && item.countrys !== null
          ? item.countrys
          : { id: null, name: String(item.countrys || "") },
    }));
    setEditableHistory(normalized);
  }, [trackHistory]);

  const handleChange = (index, field, value) => {
    const updated = [...editableHistory];

    if (field === "progress") {
      const selected = progressLists.find((p) => p.name === value);
      updated[index].progresses = selected ?? { id: null, name: value };
    } else if (field === "country") {
      const selected = countries.find((c) => c.name === value);
      updated[index].countrys = selected ?? { id: null, name: value };
    } else {
      updated[index][field] = value;
    }

    setEditableHistory(updated);
  };

  const handleSave = async (index) => {
    try {
      await updateDeliveryStatusApi(editableHistory[index]);
      await retrieveTracking();
      setEditingIndex(null);
    } catch (error) {
      console.error("Error updating delivery status:", error);
      alert("Failed to update delivery status. Please try again.");
    }
  };

  const handleAddTracking = () => {
    const newTracking = {
      tracking_id: mainTrackingID,
      date: "",
      time: "",
      progresses: { id: null, name: "" },
      countrys: { id: null, name: "" },
    };
    const updated = [...editableHistory, newTracking];
    setEditableHistory(updated);
    setEditingIndex(updated.length - 1);
  };

  const handleDelete = async (index) => {
    const confirm = window.confirm("Are you sure you want to delete this tracking entry?");
    if (!confirm) return;

    const item = editableHistory[index];

    try {
      // If existing entry with ID, call API to delete
      if (item.id) {
        await deleteSpecificTrackingApi(item.id);
        await retrieveTracking();
      }

      // Remove from local state
      const updated = [...editableHistory];
      updated.splice(index, 1);
      setEditableHistory(updated);

      if (editingIndex === index) setEditingIndex(-1);
    } catch (error) {
      console.error("Error deleting tracking:", error);
      alert("Failed to delete tracking. Please try again.");
    }
  };

  return (
    <div className="container mb-5">
      <div className="card p-4 shadow-sm" style={{ width: "100%", borderRadius: "12px" }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="tracking-h2 text-start">Delivery Status</h2>
          <button className="btn btn-outline-primary btn-sm" onClick={handleAddTracking}>
            ➕ Add Tracking
          </button>
        </div>

        <div className="timeline">
          {Array.isArray(editableHistory) &&
            editableHistory.map((item, index) => (
              <div key={index} className="timelineItem">
                <div
                  className={`statusIcon ${index === 0 ? "current-status" : ""} ${
                    item.progresses?.name === "Delivered" ? "delivered" : ""
                  }`}
                ></div>

                <div className="timelineContent">
                  <div className="line"></div>

                  <div className="d-flex justify-content-between align-items-start">
                    <div className="d-flex">
                      <div className="mr-5" style={{ marginRight: "30px" }}>
                        {editingIndex === index ? (
                          <>
                            <InputField
                              label="Date"
                              type="date"
                              value={item.date}
                              setValue={(val) => handleChange(index, "date", val)}
                            />
                            <InputField
                              label="Time"
                              type="time"
                              value={item.time}
                              setValue={(val) => handleChange(index, "time", val)}
                            />
                          </>
                        ) : (
                          <>
                            <p className="date">{item.date || "—"}</p>
                            <p className="date">{item.time ? formatTime(item.time) : "—"}</p>
                          </>
                        )}
                      </div>

                      <div className="ml-5">
                        {editingIndex === index ? (
                          <>
                            <InputField
                              label="Progress"
                              type="select"
                              options={progressLists}
                              value={item.progresses?.name || ""}
                              setValue={(val) => handleChange(index, "progress", val)}
                            />
                            <InputField
                              label="Country"
                              type="select"
                              options={countries}
                              value={item.countrys?.name || ""}
                              setValue={(val) => handleChange(index, "country", val)}
                            />
                          </>
                        ) : (
                          <>
                            <p className="status">
                              {typeof item.progresses?.name === "string"
                                ? item.progresses.name
                                : "—"}
                            </p>
                            <p className="location">
                              {typeof item.countrys?.name === "string"
                                ? item.countrys.name
                                : "—"}
                            </p>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="d-flex gap-2">
                      {editingIndex === index ? (
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => handleSave(index)}
                        >
                          Save
                        </button>
                      ) : (
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => setEditingIndex(index)}
                        >
                          Edit
                        </button>
                      )}

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(index)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default DeliveryStatus;
