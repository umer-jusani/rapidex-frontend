import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import "./tracking-preview.css";
import FlightStatus from "@/components/UI/Tracking/Preview/FlightStatus";
import ShippingInfo from "@/components/UI/Tracking/Preview/ShippingInfo";
import DeliveryStatus from "@/components/UI/Tracking/Preview/DeliveryStatus";
import { getSpecificTrackingApi } from "@/app/api/tracking/trackingApi";

export default function TrackingPreviewModal({
  isOpen,
  setIsOpen,
  countries = [],
  progressLists = [],
  loading,
  mainTrackingID,
}) {
  const toggleModal = () => setIsOpen(!isOpen);

  const [trackHistory, setTrackHistory] = useState([]);
  const [invoice, setInvoice] = useState("");
  const [trackMessage, setTrackMessage] = useState("");
  const retrieveTracking = async (tracking = mainTrackingID) => {
    console.log("tracking....", tracking);
    if (!tracking) {
      return;
    }
    const response = await getSpecificTrackingApi(tracking);
    if (!response) {
      return;
    }
    if (response?.status != 200) {
      setTrackMessage("Invalid Tracking Number");
    } else {
      setTrackMessage("");
      console.log("Track history response:", response?.data?.trackHistoy);
      setTrackHistory(response?.data?.trackHistoy);
      setInvoice(response.data.invoice);
    }
  };

  useEffect(() => {
    retrieveTracking(mainTrackingID);
  }, []);

  useEffect(() => {
    console.log("Track history updated successfully...:", trackHistory);
  }, [trackHistory]);
  if (trackMessage.length > 0) {
    return (
      <div>
        <div
          className={`modal fade ${isOpen ? "show d-block" : ""}`}
          tabIndex="-1"
          role="dialog"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              {/* Modal Header */}
              <div className="modal-header justify-content-center position-relative">
                <h5 className="modal-title m-0">Tracking Preview</h5>
                <button
                  type="button"
                  className="position-absolute"
                  style={{
                    top: "10px",
                    right: "10px",
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                  }}
                  onClick={toggleModal}
                >
                  <FaTimes size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="modal-body text-center">
                <h2 className="text-danger">{trackMessage}</h2>
              </div>

              {/* Optional Footer */}
              <div className="modal-footer justify-content-center">
                <button className="btn btn-secondary" onClick={toggleModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        className={`modal fade ${isOpen ? "show d-block" : ""}`}
        tabIndex="-1"
        role="dialog"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <div className="modal-dialog modal-xl" role="document">
          <div className="modal-content">
            <div className="modal-header d-flex justify-content-center position-relative">
              <h5 className="modal-title">Tracking Preview</h5>
              <button
                className="close-icon position-absolute"
                style={{
                  top: "10px",
                  right: "10px",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                }}
                onClick={toggleModal}
              >
                <FaTimes size={20} />
              </button>
            </div>
            <div className="modal-body text-center">
              <div className="row">
                <div className="container main-container-tracking p-5">
                  <div className="row">
                    <div className="col-md-6">
                      <h2 className="services-title tracking-gradient-text  mt-2 mb-5">
                        Shipping Details
                      </h2>
                    </div>
                    <div className="col-md-6">
                      <div>
                        <div className="d-flex tracking-upper-div mt-2  ">
                          {mainTrackingID}
                        </div>
                        {trackMessage.length > 0 && (
                          <b
                            style={{
                              float: "right",
                              marginRight: "260px",
                              color: "red",
                              fontWeight: "400",
                              fontSize: "12px",
                              mmarginTop: "-450px",
                            }}
                          >
                            {trackMessage}
                          </b>
                        )}
                      </div>
                    </div>
                  </div>
                  <center>
                    <FlightStatus
                      invoice={invoice}
                      trackHistory={trackHistory}
                    />
                  </center>

                  {trackMessage.length <= 0 && (
                    <div className="row">
                      {/* <div className="col-md-1"></div> */}
                      <div className="col-lg-6">
                        <ShippingInfo
                          invoice={invoice}
                          trackingID={mainTrackingID}
                          trackHistory={trackHistory}
                        />
                      </div>
                      <div className="col-lg-5 mt-5">
                        <DeliveryStatus
                          mainTrackingID={mainTrackingID}
                          countries={countries}
                          progressLists={progressLists}
                          trackHistory={trackHistory}
                          retrieveTracking={async (mainTrackingID) => {
                            // console.log("Retrieving tracking...", mainTrackingID);
                            await retrieveTracking(mainTrackingID);
                          }}
                        />
                      </div>
                      <div className="col-lg-1"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
