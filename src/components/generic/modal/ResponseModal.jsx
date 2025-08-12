import { useState } from "react";
import "./modal.css";
import Parcel from "../../../../public/success-modal/parcel-delivery.gif";
import Image from "next/image";
import { FaFileInvoice, FaFilePdf, FaListUl, FaTimes } from "react-icons/fa";
import Link from "next/link";

export default function ResponseModal({
  isOpen,
  airwayBillNo,
  page,
  message,
  type,
  setIsOpen,
}) {
  const toggleModal = () => setIsOpen(!isOpen);
  return (
    <div>
      {type == "success" && (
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
                  className="parcel-image"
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
              </div>
              {page == "invoice" && (
                <div className="modal-footer d-flex justify-content-center">
                  <button
                    className="btn m-2"
                    onClick={() => {
                      const url = `https://portal-backend.rapidexpress.pk/api/invoice-pdf/${airwayBillNo?.value}`;
                      window.open(url, "_blank");
                    }}
                  >
                    <FaFilePdf className="font-icon" />
                  </button>
                  <button className="btn m-2" title="Invoice Lists">
                    <Link href="/invoice">
                      {" "}
                      <FaListUl className="font-icon" />{" "}
                    </Link>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {type == "error" && (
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
                  className="parcel-image"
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
              {/* <div className="modal-body text-center">
                <h4 className="error-heading text-center">Oops...</h4>
                <p>Something went wrong</p>
                
              </div> */}

              <div className="modal-body text-center">
                <h4 className="error-heading text-center">Oops...</h4>
                <p>Something went wrong.</p>
              </div>
              <div className="modal-footer d-flex justify-content-center">
                <button
                  className="btn m-2"
                  onClick={() => alert("Create new invoice")}
                >
                  <FaFileInvoice className="font-icon" />
                </button>
                <button className="btn m-2" onClick={() => alert("View PDF")}>
                  <FaFilePdf className="font-icon" />
                </button>
                <button
                  className="btn m-2"
                  title="Invoice Lists"
                  onClick={() => alert("Go to invoice list")}
                >
                  <FaListUl className="font-icon" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
