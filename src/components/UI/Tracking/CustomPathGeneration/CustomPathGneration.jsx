"use client";
import React, { useEffect, useState } from "react";
import Loader from "@/components/generic/loader/loader";
import Header from "@/components/Header/Header";
import "./custom-path.css";

import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import {
  storePathApi,
  updatePathNameApi,
  deletePathApi,
  retrievePathApi,
} from "@/app/api/tracking/path/pathApi";
import {
  deleteStepApi,
  storeStepApi,
  updateStepApi,
  reorderStepsApi,
  updateStepCountryApi,
} from "@/app/api/tracking/path/stepApi";
import { getCountriesApi } from "@/app/api/countries/countriesApi";
import SmallSpinner from "@/components/generic/spinner/SmallSpinner";

const CustomPathGeneration = ({
  customPath,
  showCanvas,
  progressList,
  closeCanvas,
  loader,
  retrievePath,
  setCustomPath
}) => {
  const [editingStep, setEditingStep] = useState({});
  const [cardNameDraft, setCardNameDraft] = useState({});
  const [savingCard, setSavingCard] = useState({});
  const [countriesList, setCountriesList] = useState([]);

  useEffect(() => {
    retrieveCountries();
  }, []);

 

  const retrieveCountries = async () => {
    const response = await getCountriesApi();
    setCountriesList(response?.data?.countries || []);
  };

  const handleAddPathFromCard = async () => {
    await storePathApi({ name: "" });
    retrievePath();
  };

  const handleSaveCardName = async (cardId) => {
    setSavingCard((prev) => ({ ...prev, [cardId]: true }));
    const name = cardNameDraft[cardId] || `Path ${cardId}`;
    await updatePathNameApi(cardId, name);
    // await retrievePath();
    await retrievePath();
    setSavingCard((prev) => ({ ...prev, [cardId]: false }));
  };

  const handleEditCardName = (cardId, currentName) => {
    setCardNameDraft((prev) => ({ ...prev, [cardId]: currentName }));
    setCustomPath((prev) =>
      prev.map((card) =>
        card.id === cardId ? { ...card, editing: true } : card
      )
    );
  };

  const handleDeleteCard = async (cardId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this card?"
    );
    if (!confirmDelete) return;
    await deletePathApi(cardId);
    retrievePath();
  };

  const handleAddStepToCard = (cardId) => {
    setEditingStep((prev) => ({
      ...prev,
      [cardId]: { selectedOption: "", isNew: true },
    }));
  };

  const handleConfirmStep = async (cardId) => {
    const selected = editingStep[cardId]?.selectedOption;
    if (!selected) return;
    await storeStepApi(cardId, selected);
    retrievePath();

    const updated = { ...editingStep };
    delete updated[cardId];
    setEditingStep(updated);
  };

  const handleCancelStep = (cardId) => {
    const updated = { ...editingStep };
    delete updated[cardId];
    setEditingStep(updated);
  };

  const handleUpdateStep = async (stepId, days) => {
    await updateStepApi(stepId, days);
    retrievePath();
  };

  const handleUpdateStepCountry = async (stepId, country) => {
    await updateStepCountryApi(stepId, country);
    retrievePath();
  };

  const handleDeleteStep = async (cardId, stepId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this step?"
    );
    if (!confirmDelete) return;
    await deleteStepApi(stepId);
    retrievePath();
  };

  const handleDragEnd = (result) => {
    try {
      const { source, destination } = result;
      if (!destination || source.droppableId !== destination.droppableId)
        return;

      const cardId = parseInt(source.droppableId);
      const cardIndex = customPath.findIndex((c) => c.id === cardId);
      if (cardIndex === -1) return;

      const updatedSteps = Array.from(customPath[cardIndex].steps);
      const [movedStep] = updatedSteps.splice(source.index, 1);
      updatedSteps.splice(destination.index, 0, movedStep);

      const updatedCustomPath = [...customPath];
      updatedCustomPath[cardIndex] = {
        ...customPath[cardIndex],
        steps: updatedSteps,
      };

      setCustomPath(updatedCustomPath);

      const stepIds = updatedSteps.map((step) => step.id);
      setTimeout(() => {
        reorderStepsApi(stepIds);
      }, 300);
    } catch (e) {
      console.error("Drag error:", e);
    }
  };

  if (loader) return <Loader />;

  return (
    <div
      className={`offcanvas offcanvas-start ${showCanvas ? "show" : ""}`}
      style={{
        visibility: showCanvas ? "visible" : "hidden",
        width: "100vw",
        zIndex: 1055,
        backgroundColor: "white",
      }}
    >
      <div className="offcanvas-header offcanvas-header-main mt-5">
        <h5 className="offcanvas-title">Custom Tracking Path</h5>
        <button
          className="btn btn-primary add-path btn-sm"
          style={{ background: "#ff663f", color: "white" }}
          onClick={handleAddPathFromCard}
        >
          Add Path
        </button>
        <button
          type="button"
          className="btn-close text-reset"
          onClick={() => closeCanvas(true)}
        ></button>
      </div>

      <div className="offcanvas-body">
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="custom-path row">
            {customPath.map((item) => (
              <div key={item.id} className="col-md-4 mb-4">
                <div className="custom-card shadow-sm p-4 rounded">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center gap-2 w-100">
                      {item.editing ? (
                        <>
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Enter path name"
                            value={cardNameDraft[item.id] || ""}
                            onChange={(e) =>
                              setCardNameDraft((prev) => ({
                                ...prev,
                                [item.id]: e.target.value,
                              }))
                            }
                          />
                          <button
                            className="btn btn-sm btn-success"
                            onClick={() => handleSaveCardName(item.id)}
                            disabled={savingCard[item.id]}
                          >
                            {savingCard[item.id] ? <SmallSpinner /> : "✔"}
                          </button>
                        </>
                      ) : (
                        <>
                          <h6 className="mb-0 flex-grow-1">{item.name}</h6>
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() =>
                              handleEditCardName(item.id, item.name)
                            }
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                        </>
                      )}
                    </div>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      title="Delete Card"
                      onClick={() => handleDeleteCard(item.id)}
                    >
                      <i className="bi bi-x"></i>
                    </button>
                  </div>

                  <Droppable droppableId={String(item.id)}>
                    {(provided) => (
                      <div
                        className="timeline-custom-path mb-3"
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                      >
                        {(item.steps || []).map((step, index) => (
                          <Draggable
                            key={`step-${step.id}`}
                            draggableId={String(step.id)}
                            index={index}
                          >
                            {(provided) => (
                              <div
                                className="timeline-custom-path-step"
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <div className="timeline-custom-path-marker">
                                  <div
                                    className={`circle-cutom-path ${
                                      index === item.steps.length - 1
                                        ? "last"
                                        : ""
                                    }`}
                                  />
                                  {index !== item.steps.length - 1 ? (
                                    <div className="line-custom-path" />
                                  ) : (
                                    <div className="dashed-line" />
                                  )}
                                </div>

                                <div className="timeline-content-custom-path d-flex justify-content-between align-items-start gap-2 w-100">
                                  <div className="w-100">
                                    <label className="form-label fw-semibold mb-1 text-muted small">
                                      {step?.progress?.name || "Unnamed Step"}
                                    </label>
                                    <div className="d-flex gap-2">
                                      {/* Days input */}
                                      <div className="input-group input-group-sm w-33">
                                        <span className="input-group-text bg-light border-0">
                                          <i
                                            className="bi bi-calendar-day"
                                            style={{ color: "#888" }}
                                          ></i>
                                        </span>
                                        <input
                                          type="number"
                                          min="0"
                                          className="form-control rounded-end border-0 shadow-sm"
                                          placeholder="Days"
                                          style={{ backgroundColor: "#f9f9f9" }}
                                          value={step.days || ""}
                                          onChange={(e) => {
                                            const days = e.target.value;
                                            handleUpdateStep(step.id, days);
                                          }}
                                        />
                                      </div>

                                      {/* Country Select */}
                                      <select
                                        className="form-select form-select-sm w-33"
                                        defaultValue=""
                                        value={step.country || ""}
                                        onChange={(e) => {
                                          const country = e.target.value;
                                          handleUpdateStepCountry(
                                            step.id,
                                            country
                                          );
                                        }}
                                      >
                                        <option value="">Select Country</option>
                                        {countriesList?.map((country) => (
                                          <option
                                            key={country.id}
                                            value={country.id}
                                          >
                                            {country.name}
                                          </option>
                                        ))}
                                      </select>
                                    </div>
                                  </div>
                                  {!editingStep[item.id] && (
                                    <button
                                      className="btn btn-sm btn-outline-danger mt-4"
                                      title="Remove Step"
                                      onClick={() =>
                                        handleDeleteStep(item.id, step.id)
                                      }
                                    >
                                      <i className="bi bi-x"></i>
                                    </button>
                                  )}
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}

                        {editingStep[item.id] && (
                          <div className="timeline-custom-path-step">
                            <div className="timeline-custom-path-marker">
                              <div className="circle" />
                              <div className="dashed-line" />
                            </div>
                            <div className="timeline-content-custom-path d-flex align-items-center gap-2">
                              <select
                                className="form-select form-select-sm"
                                value={editingStep[item.id].selectedOption}
                                onChange={(e) =>
                                  setEditingStep((prev) => ({
                                    ...prev,
                                    [item.id]: {
                                      ...prev[item.id],
                                      selectedOption: e.target.value,
                                    },
                                  }))
                                }
                              >
                                <option value="">Select Step</option>
                                {progressList?.map((opt) => (
                                  <option key={opt.id} value={opt.id}>
                                    {opt.name}
                                  </option>
                                ))}
                              </select>
                              <button
                                className="btn btn-sm btn-success"
                                onClick={() => handleConfirmStep(item.id)}
                              >
                                ✔
                              </button>
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => handleCancelStep(item.id)}
                              >
                                ✖
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </Droppable>

                  <div className="text-end">
                    <button
                      className="btn btn-outline-success btn-sm"
                      onClick={() => handleAddStepToCard(item.id)}
                      disabled={!!editingStep[item.id]}
                    >
                      + Add Step
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
};

export default CustomPathGeneration;
