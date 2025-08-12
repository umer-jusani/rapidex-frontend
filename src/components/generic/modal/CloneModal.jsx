import { useState } from "react";
import "./modal.css";
import Parcel from "../../../../public/clone-modal/invoice.gif";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";
import InputField from "../form/InputField";

export default function CloneModal({
  isOpen,
  message,
  selectedInvoice,
  setIsCloneOpen,
  cloneInvoice,
}) {
  const toggleModal = () => setIsCloneOpen(!isOpen);
  const [cloneNumber, setCloneNumber] = useState(1);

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
              <p>{message}</p>
              <InputField
                key={"field"}
                label={"No of clones"}
                type={"text"}
                value={cloneNumber}
                setValue={(value) => {
                  if (
                    (!isNaN(value) && value >= 1 && value <= 10) ||
                    value == ""
                  ) {
                    setCloneNumber(value);
                  }
                }}
              />
            </div>
            <div className="modal-footer d-flex justify-content-center">
              <button
                className="btn yes-btn m-2"
                style={{ borderRadius: "0" }}
                onClick={() =>
                  cloneInvoice(
                    selectedInvoice.length > 0 ? selectedInvoice[0] : "",
                    cloneNumber
                  )
                }
              >
                Clone
              </button>
              <button
                className="btn cancel-btn m-2"
                title="Invoice"
                onClick={() => {
                  setIsCloneOpen(false);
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
