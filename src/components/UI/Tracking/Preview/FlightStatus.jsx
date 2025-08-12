import "./Flight.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBox } from "@fortawesome/free-solid-svg-icons";
import { useMemo } from "react";

const FlightStatus = ({ invoice, trackHistory }) => {
  const pickedUpFromPakistan = useMemo(() => {
    if (!trackHistory) return [];
    return trackHistory.filter(
      (item) =>
        item.progresses?.name?.toLowerCase().includes("picked up") &&
        item.countrys?.name?.toLowerCase() === "pakistan"
    );
  }, [trackHistory]);

  const departedFromPakistan = useMemo(() => {
    if (!trackHistory || !invoice) return [];
    return trackHistory.filter(
      (item) =>
        item.countrys?.name?.toLowerCase() !== "pakistan" 
    );
  }, [trackHistory, invoice]);

  const arrivedAtDestination = useMemo(() => {
    if (!trackHistory || !invoice) return [];
    return trackHistory.filter(
      (item) =>
        item.countrys?.name?.toLowerCase() ===
        invoice?.receiver?.receiver_country?.name?.toLowerCase()
    );
  }, [trackHistory, invoice]);

  const arrivedAtCustomerDestination = useMemo(() => {
    if (!trackHistory || trackHistory.length === 0) return [];
    if (trackHistory[0].progress !== 17) return false;
    return arrivedAtDestination;
  }, [trackHistory, arrivedAtDestination]);

  if (!invoice || !trackHistory) {
    return <div className="container my-4">No tracking information available.</div>;
  }

  return (
    <div className="container my-4">
      <div className="row text-center align-items-center">
        <center>
          <div className="col-md-8">
            <div className="d-flex justify-content-between align-items-center">
              {/* Accepted */}
              <div className={`status-box ${pickedUpFromPakistan.length > 0 ? "passed" : ""}`}>
                {pickedUpFromPakistan.length > 0 && <i className="bi flight-icons bi-check"></i>}
                <div className="flight-status-inner">
                  <div className="box-icon">
                    <FontAwesomeIcon icon={faBox} className="text-blue-500 text-2xl" />
                  </div>
                  <p>Accepted</p>
                </div>
              </div>

              {/* Departed */}
              <div className={`status-box ${departedFromPakistan.length > 0 ? "passed" : ""}`}>
                {departedFromPakistan.length > 0 && <i className="bi flight-icons bi-check"></i>}
                <div className="flight-status-inner">
                  <div className="plane-icon">
                    <i className="bi bi-airplane-fill"></i>
                  </div>
                  <p>Departed</p>
                </div>
              </div>

              {/* Arrived */}
              <div className={`status-box ${arrivedAtDestination.length > 0 ? "passed" : ""}`}>
                {arrivedAtDestination.length > 0 && <i className="bi flight-icons bi-check"></i>}
                <div className="flight-status-inner">
                  <i className="bi icon bi-flag"></i>
                  <p>Arrived</p>
                </div>  
              </div>

              {/* Delivered */}
              <div className={`status-box delivered ${arrivedAtCustomerDestination.length > 0 ? "passed" : ""}`}>
                {arrivedAtCustomerDestination.length > 0 && <i className="bi flight-icons bi-check" style={{color:"white"}}></i>}
                <div className="flight-status-inner">
                  <i style={{color:"white"}} className="bi icon bi-box"></i>
                  <p style={{color:"white"}}>Delivered</p>
                </div>
              </div>
            </div>
          </div>
        </center>

        {/* Country Timeline */}
        <center>
          <div className="d-flex justify-content-between">
            <div>
              <div className="bg-light mx-auto d-flex justify-content-center align-items-center">
                <span className="country-name">{invoice?.shipper?.shipper_country?.name || "Pakistan"}</span>
              </div>
            </div>

            <div className="container main-steps">
              <div className="progress-container d-flex align-items-center">
                <div className={`step ${pickedUpFromPakistan.length > 0 ? "active" : ""}`}>1</div>
                <div className={`progress-line ${departedFromPakistan.length > 0 ? "completed" : ""}`}></div>
                <div className="step position-relative">
                  {departedFromPakistan.length > 0 ? (
                    <div className="step active">2</div>
                  ) : (
                    <>&#128065;</>
                  )}
                </div>
                <div className={`progress-line ${arrivedAtDestination.length > 0 ? "completed" : ""}`}></div>
                <div className="step position-relative">
                  {arrivedAtDestination.length > 0 ? (
                    <div className="step active">3</div>
                  ) : (
                    <>&#128065;</>
                  )}
                </div>
                <div className={`progress-line ${arrivedAtCustomerDestination.length > 0 ? "completed" : ""}`}></div>
                <div className="step position-relative">
                  {arrivedAtCustomerDestination.length > 0 ? (
                    <div className="step active">4</div>
                  ) : (
                    <>&#128065;</>
                  )}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-light mx-auto d-flex justify-content-center align-items-center">
                <span className="country-name">{invoice?.receiver?.receiver_country?.name || "Unknown"}</span>
              </div>
            </div>
          </div>
        </center>
      </div>
    </div>
  );
};

export default FlightStatus;
