import { useState } from "react";
import "./modal.css";
import Parcel from "../../../../public/delete-modal/trash.gif";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";

export default function DeleteModal({
  isOpen,
  message,
  selectedInvoice,
  selectedTrackingID,
  setIsOpen,
  confirmedDelete,
}) {
  const toggleModal = () => setIsOpen(!isOpen);
  return (
    <div>
      <div
        className={`modal fade ${isOpen ? "show d-block" : ""}`}
        tabIndex="-1"
        role="dialog"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header d-flex justify-content-center position-relative">
              <Image
                src={Parcel}
                alt="Parcel Delivery"
                className="trash-image"
              />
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
              <div>{message}</div>
            </div>
            <div className="modal-footer d-flex justify-content-center">
              <button
                className="btn yes-btn m-2"
                style={{ borderRadius: "0" }}
                onClick={() =>
                  confirmedDelete(
                    selectedInvoice.length
                      ? selectedInvoice
                      : selectedTrackingID
                  )
                }
              >
                Yes
              </button>
              <button
                className="btn cancel-btn m-2"
                title="Invoice"
                onClick={() => {
                  setIsOpen(false);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
