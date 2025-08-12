import { useState } from "react";
import { FaTimes } from "react-icons/fa";

export default function UploadFileModal({
  isOpen,
  setIsOpen,
  loading,
  cardTitles,
  uploadFile,
}) {
  const [selectedCard, setSelectedCard] = useState(null);
  const [file, setFile] = useState(null);

  const toggleModal = () => setIsOpen(!isOpen);

  const handleCardClick = (cardId) => {
    setSelectedCard(cardId);
    document.getElementById(`file-input-${cardId}`).click();
  };

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = () => {
    if (file && selectedCard !== null) {
      const selectedCardDetails = cardTitles[selectedCard - 1]; // Get the selected card object
      if (selectedCardDetails && selectedCardDetails.url) {
        uploadFile(file, selectedCardDetails.url); // Pass file and the respective URL to the API
      }
    }
  };

  return (
    <div>
      <div
        className={`modal fade ${isOpen ? "show d-block" : ""}`}
        tabIndex="-1"
        role="dialog"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <div className="modal-dialog modal-lg" role="document">
          <div className="modal-content">
            <div className="modal-header d-flex justify-content-center position-relative">
              <h5 className="modal-title">Upload File</h5>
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
                {cardTitles?.map((card, index) => (
                  <div
                    key={index}
                    className={`col-md-${12 / cardTitles.length} mb-3`}
                  >
                    <div
                      className={`card ${
                        selectedCard === index + 1 ? "selected-card" : ""
                      }`}
                      style={{
                        cursor: "pointer",
                        padding: "20px",
                        border: "1px solid #ddd",
                        textAlign: "center",
                      }}
                      onClick={() => handleCardClick(index + 1)} // cardId starts at 1
                    >
                      <div style={{ marginBottom: "10px" }}>{card.icon}</div>
                      <h5 className="file-upload-heading">{card.title}</h5>
                      <p className="file-upload-para">
                        Select this card to upload file
                      </p>
                      {selectedCard === index + 1 && file && (
                        <div className="selected-file-info">
                          <p>{file.name}</p>
                        </div>
                      )}
                    </div>
                    <input
                      type="file"
                      id={`file-input-${index + 1}`} // Ensure each input has a unique id
                      style={{ display: "none" }}
                      onChange={handleFileChange}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer d-flex justify-content-center">
              <button
                className="btn btn-main btn-primary m-2"
                onClick={handleUpload}
                disabled={!file || !selectedCard || loading} // Disable button when loading
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    ></span>{" "}
                    Uploading...
                  </>
                ) : (
                  "Upload"
                )}
              </button>

              <button
                className="btn btn-main btn-secondary m-2"
                onClick={toggleModal}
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
