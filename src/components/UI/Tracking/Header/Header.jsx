import InputField from "@/components/generic/form/InputField";
import React from "react";

const HeaderButtons = ({
  onAdd,
  // onAddDelay,
  onDelete,
  onEndTracking,
  onUpload,
  showPath,
  toggleFilter,
  customPath,
  handleChange,
}) => {
  const btnStyle = {
    marginLeft: "5px",
    backgroundColor: "#ff663f",
    color: "white",
    float: "left",
  };

  const [steps, setStep] = React.useState();

  const handleInputChange = (value) => {
    setStep(value);
    handleChange(value);
  };

  return (
    <>
      <button className="btn btn-sm" style={btnStyle} onClick={toggleFilter}>
        <i className="bi bi-filter"></i>
      </button>
      <button className="btn btn-sm" style={btnStyle} onClick={onAdd}>
        <i className="bi bi-plus"></i>/<i className="bi bi-pencil"></i>
      </button>
      <button className="btn btn-sm" style={btnStyle} onClick={onEndTracking}>
        <i className="bi bi-x-circle"></i>
      </button>
      <button className="btn btn-sm" style={btnStyle} onClick={onUpload}>
        <i className="bi bi-upload"></i>
      </button>
      <button className="btn btn-sm" style={btnStyle} onClick={onDelete}>
        <i className="bi bi-trash"></i>
      </button>
      <button className="btn btn-sm" style={btnStyle} onClick={showPath}>
        <i className="bi bi-geo-alt"></i>
      </button>
      <div className="mt-5" style={{ width: "150px" }}>
        <InputField
          label={"Steps"}
          type="select"
          value={steps}
          setValue={(value) => handleInputChange(value)}
          options={customPath}
        />
      </div>
    </>
  );
};

export default HeaderButtons;
