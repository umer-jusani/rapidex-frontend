import { useEffect, useState } from "react";
import "../modal.css";
import Parcel from "../../../../../public/clone-modal/invoice.gif";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";
import InputField from "../../form/InputField";

export default function InvoiceFilterModal({
  isFliterModalOpen,
  message,
  setIsFilterModalOpen,
  filterInvoice,
}) {
  const [filterValue, setFilterValue] = useState(null);
  const [label1, setLabel1] = useState("");
  const [label1Value, setLabel1Value] = useState("");
  const [label2, setLabel2] = useState("");
  const [label2Value, setLabel2Value] = useState("");
  const options = [
    { name: "Shipping Reference" },
    { name: "Shipping Date" },
    { name: "Consignee" },
    { name: "Carrier" },
    { name: "Tracking ID" },
    { name: "Date" },
    { name: "Month" },
    { name: "From To" },
  ];

  const toggleModal = () => setIsFilterModalOpen(!isFliterModalOpen);

  const handleFilterValue = (value) => {
    setFilterValue(value);
    switch (value?.name) {
      case "Date":
        setLabel1("Date");
        setLabel2("");
        break;
      case "Month":
        setLabel1("Month");
        setLabel2("Year");
        break;
      case "From To":
        setLabel1("From");
        setLabel2("To");
        break;
      default:
        setLabel1("");
        setLabel2("");
    }
  };

  return (
    <div>
      <div
        className={`modal fade ${isFliterModalOpen ? "show d-block" : ""}`}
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
                key={"field15"}
                label={"Filter"}
                type={"select"}
                value={filterValue}
                options={options}
                setValue={(value) => handleFilterValue(value)}
              />
              {(filterValue?.name === "Date" ||
                filterValue?.name === "Shipping Date") && (
                <InputField
                  label={"Date"}
                  type="date"
                  value={label1Value}
                  setValue={(value) => setLabel1Value(value)}
                />
              )}
              {[
                "Shipping Reference",
                "Tracking ID",
                "Consignee",
                "Carrier",
              ].includes(filterValue?.name) && (
                <InputField
                  label={"value"}
                  type="text"
                  value={label1Value}
                  setValue={(value) => setLabel1Value(value)}
                />
              )}
              {filterValue?.name === "Month" && (
                <>
                  <InputField
                    key={"field14"}
                    label={label1}
                    type="month"
                    value={label1Value}
                    setValue={(value) => setLabel1Value(value)}
                  />
                </>
              )}
              {filterValue?.name === "From To" && (
                <>
                  <InputField
                    key={"field14"}
                    label={label1}
                    type="date"
                    value={label1Value}
                    setValue={(value) => {
                      setLabel1Value(value);
                    }}
                  />
                  <InputField
                    key={"field12"}
                    label={label2}
                    type="date"
                    value={label2Value}
                    setValue={(value) => {
                      setLabel2Value(value);
                    }}
                  />
                </>
              )}
            </div>
            <div className="modal-footer d-flex justify-content-center">
              <button
                className="btn yes-btn m-2"
                style={{ borderRadius: "0" }}
                onClick={() => {
                  filterInvoice(filterValue.name, label1Value, label2Value);
                  setIsFilterModalOpen(false);
                }}
              >
                Filter
              </button>
              <button
                className="btn cancel-btn m-2"
                title="Invoice"
                onClick={() => setIsFilterModalOpen(false)}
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
