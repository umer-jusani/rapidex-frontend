import { FaRegCopy } from "react-icons/fa";
import "./DeliveryStatus.css";

const ShippingInfo = ({ invoice, trackingID }) => {
  return (
    <div className="container d-flex justify-content-center mt-5">
      <div
        className="card p-4 shadow-sm"
        style={{
          width: "100%",
          borderRadius: "12px",
        }}
      >
        {/* Heading */}
        <h2
          className="text-start mb-4"
          style={{ fontSize: "24px", fontWeight: "400" }}
        >
          Shipping Info
        </h2>

        {/* Top Section: Tracking, Courier, Type */}
        <div className="row mb-4">
          <div className="row">
            <div className="shipper-info-sec col-sm-4">
              <div>
                <small className="text-tracking text-muted">
                  Tracking number
                </small>
              </div>
              <div>
                <span className="text-tracking">
                  {trackingID}{" "}
                  <FaRegCopy className="ms-1" style={{ cursor: "pointer" }} />
                </span>
              </div>
            </div>
            <div
              className="shipper-info-sec col-sm-4 px-4"
              style={{
                borderLeft: "1px solid gray",
                borderRight: "1px solid gray",
              }}
            >
              <div>
                <small className="text-tracking text-muted">Carrier</small>
              </div>
              <div>
                <span className="text-tracking">
                  {invoice?.shipper_info?.invoice_carrier?.name}
                </span>
              </div>
            </div>
            <div className="shipper-info-sec col-sm-4 px-4">
              <div>
                <small className="text-tracking text-muted">Destination</small>
              </div>
              <div>
                <span className="text-tracking">
                  {invoice?.receiver?.receiver_country?.name}
                </span>
              </div>
            </div>
          </div>

        </div>

        <hr className="shipperinfo-separator" />
        <div className="row mb-4">
          <div className="row">
            <div className="shipper-info-sec col-sm-4">
              <div>
                <small className="text-tracking text-muted">Quantity</small>
              </div>
              <div>
                <span className="text-tracking">
                <span className="text-tracking">{invoice?.shipper_info?.pieces} Pieces</span>
                </span>
              </div>
            </div>
            <div
              className="shipper-info-sec col-sm-4 px-4"
              style={{
                borderLeft: "1px solid gray",
                borderRight: "1px solid gray",
              }}
            >
               <div>
                <small className="text-tracking text-muted">Weight</small>
              </div>
              <div>
                <span className="text-tracking">
                {invoice?.shipper_info?.weight} Kg
                </span>
              </div>
            </div>
            <div className="shipper-info-sec col-sm-4 px-4">
              <div>
                <small className="text-tracking text-muted">Forwarding</small>
              </div>
              <div>
                <span className="text-tracking">
                {invoice?.shipper_info?.forwarding_no}
                </span>
              </div>
            </div>
          </div>

        </div>
        {/* Bottom Section: Quantity, Weight, Price */}
        {/* <div className="row mb-4">
          <div className="col-12 d-flex align-items-center justify-content-between">
            <div className="col-md-4">
              <div>
                <small className="text-tracking text-muted">Quantity</small>
              </div>
              <div>
                <span className="text-tracking">{invoice?.shipper_info?.pieces} Pieces</span>
              </div>
            </div>
            <div
              className="col-md-4 px-4"
              style={{
                borderLeft: "1px solid gray",
                borderRight: "1px solid gray",
              }}
            >
              <div>
                <small className="text-tracking text-muted">Weight</small>
              </div>
              <div>
                <span className="text-tracking">
                  {invoice?.shipper_info?.weight} Kg
                </span>
              </div>
            </div>
            <div className="col-md-4 px-4">
              <div>
                <small className="text-tracking text-muted">
                  Forwarding#
                </small>
              </div>
              <div>
                <span className="text-tracking">
                  {invoice?.shipper_info?.forwarding_no}
                </span>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default ShippingInfo;