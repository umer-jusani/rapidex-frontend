import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./CustomDatePicker.css";

const CustomDatePicker = ({
  selected,
  onChange,
  placeholderText = "Select date",
  dateFormat = "yyyy-MM-dd",
  className = "date-picker-input"
}) => {
  return (
    <DatePicker
      selected={selected ? new Date(selected) : null}
      onChange={onChange}
      className={className}
      placeholderText={placeholderText}
      dateFormat={dateFormat}
      isClearable
      showYearDropdown
      scrollableYearDropdown
      yearDropdownItemNumber={15}
    />
  );
};

export default CustomDatePicker; 