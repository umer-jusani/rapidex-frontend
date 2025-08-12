import React, { useEffect, useState, useRef } from "react";
import styles from "./InputField.module.css";

export default function InputField({
  label,
  type,
  value,
  setValue,
  options = [],
  readOnly = false,
  showClearIcon = true,
  error,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);

  const inputRefs = useRef({});
  const optionRefs = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!inputRefs.current[label]) {
      inputRefs.current[label] = React.createRef();
    }
  }, [label]);

  useEffect(() => {
    optionRefs.current = [];
  }, [searchQuery, options]);

  useEffect(() => {
    if (
      focusedIndex >= 0 &&
      optionRefs.current[focusedIndex] &&
      isDropdownOpen
    ) {
      optionRefs.current[focusedIndex].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [focusedIndex]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const focusInput = (label) => {
    if (inputRefs.current[label]?.current) {
      inputRefs.current[label].current.focus();
    }
  };

  const handleInputChange = (event) => {
    if (!readOnly) {
      focusInput("Reference");
      setValue(event.target.value);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSelectChange = (selectedValue, label) => {
    if (!readOnly) {
      setValue(
        selectedValue,
        label,
        label === "reference"
          ? selectedValue.account_no
          : selectedValue.tracking_code_map
      );
      setIsDropdownOpen(false);
      setSearchQuery("");
      setFocusedIndex(-1);
    }
  };

  const handleSearchChange = (event) => {
    if (!readOnly) {
      setValue(event.target.value);
      setSearchQuery(event.target.value);
      setIsDropdownOpen(true);
      setFocusedIndex(0);
    }
  };

  const handleClearInput = () => {
    if (!readOnly) {
      setValue("");
      setSearchQuery("");
      setFocusedIndex(-1);
    }
  };

  // ✅ Determine if clear button should be shown
  const shouldShowClearButton =
    value !== "" &&
    value !== null &&
    value !== undefined &&
    showClearIcon &&
    !readOnly;

  const filteredOptions = options.filter((option) => {
    const words = searchQuery.trim().split(/\s+/);
    if (typeof option === "string") {
      return words.every((word) =>
        option.toLowerCase().includes(word.toLowerCase())
      );
    }
    return words.every((word) =>
      option?.name?.toLowerCase().includes(word.toLowerCase())
    );
  });

  return (
    <div
      ref={containerRef}
      className={`${styles.inputContainer} ${error ? styles.error : ""} ${
        readOnly ? styles.readonly : ""
      }`}
    >
      {type === "select" ? (
        <div className="input-group">
          <input
            ref={inputRefs.current[label]}
            type="text"
            style={{ minWidth: "100px" }}
            className={`${styles.input} ${
              readOnly ? styles.readonlyInput : ""
            }`}
            value={typeof value === "string" ? value : value?.name || ""}
            placeholder={readOnly ? "" : `Search and select ${label}`}
            onChange={handleSearchChange}
            onClick={() => !readOnly && setIsDropdownOpen(true)}
            onKeyDown={(e) => {
              if (readOnly || !isDropdownOpen) return;
              if (e.key === "ArrowDown") {
                setFocusedIndex((prev) =>
                  prev < filteredOptions.length - 1 ? prev + 1 : 0
                );
              } else if (e.key === "ArrowUp") {
                setFocusedIndex((prev) =>
                  prev > 0 ? prev - 1 : filteredOptions.length - 1
                );
              } else if (e.key === "Enter") {
                if (filteredOptions[focusedIndex]) {
                  handleSelectChange(filteredOptions[focusedIndex], label);
                }
              } else if (e.key === "Escape") {
                setIsDropdownOpen(false);
              }
            }}
            readOnly={readOnly}
            disabled={readOnly}
          />

          {/* ✅ Conditionally show clear button for select */}
          {shouldShowClearButton && (
            <span
              className={styles.clearButton}
              onClick={handleClearInput}
              title="Clear"
              style={{ right: "40px", cursor: "pointer" }}
            >
              &times;
            </span>
          )}

          {/* ✅ Only show dropdown if not readonly */}
          {isDropdownOpen && !readOnly && (
            <div
              className={styles.dropdown}
              style={{
                maxHeight: "300px",
                minWidth: "300px",
                overflowY: "auto",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
              }}
            >
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option, index) => (
                  <div
                    key={`${option?.name || option}-${index}`}
                    ref={(el) => (optionRefs.current[index] = el)}
                    className={`${styles.dropdownItem} ${
                      index === focusedIndex ? styles.focusedItem : ""
                    }`}
                    onClick={() => handleSelectChange(option, label)}
                  >
                    {typeof option === "string" ? option : option?.name}
                  </div>
                ))
              ) : (
                <div className={styles.dropdownItem}>No results found</div>
              )}
            </div>
          )}

          <label className={`${styles.label} ${value ? styles.active : ""}`}>
            {label}
          </label>
        </div>
      ) : (
        <div
          className="input-group"
          style={{ display: "flex", alignItems: "center" }}
        >
          <input
            ref={inputRefs.current[label]}
            type={type === "password" && showPassword ? "text" : type}
            className={`${styles.input} ${
              readOnly ? styles.readonlyInput : ""
            }`}
            value={value || ""}
            placeholder={readOnly ? "" : label}
            onChange={handleInputChange}
            autoComplete="off"
            style={{
              ...(type !== "password"
                ? { width: "100%" }
                : { borderRight: "none" }),
              flex: 1,
              cursor: readOnly ? "not-allowed" : "text",
            }}
            readOnly={readOnly}
            disabled={readOnly}
          />

          {/* ✅ Conditionally show clear button for regular inputs */}
          {shouldShowClearButton && (
            <span
              className={styles.clearButton}
              onClick={handleClearInput}
              title="Clear"
              style={{
                right: type === "password" ? "80px" : "40px",
                cursor: "pointer",
                zIndex: 10,
              }}
            >
              &times;
            </span>
          )}

          <label className={`${styles.label} ${value ? styles.active : ""}`}>
            {label}
          </label>

          {/* ✅ Only show password toggle if not readonly */}
          {type === "password" && !readOnly && (
            <span
              className="input-group-text"
              style={{
                backgroundColor: "transparent",
                borderLeft: "none",
                cursor: "pointer",
              }}
              onClick={togglePasswordVisibility}
            >
              <i
                className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}
              ></i>
            </span>
          )}
        </div>
      )}
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}
