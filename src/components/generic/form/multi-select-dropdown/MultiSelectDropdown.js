import React, { useState, useRef, useEffect } from 'react';
import './style.css';

const MultiSelectDropdown = ({
    options = [],
    value = [],
    onChange,
    placeholder = "Select options...",
    searchPlaceholder = "Search carriers...",
    label = "",
    className = "",
    disabled = false,
    loading = false,
    maxSelections = null,
    showApplyButton = false,
    applyButtonText = "Apply",
    cancelButtonText = "Cancel"
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [tempValue, setTempValue] = useState(value);
    const dropdownRef = useRef(null);

    // Update tempValue when value prop changes
    useEffect(() => {
        setTempValue(value);
    }, [value]);

    // Filter options based on search term
    const filteredOptions = options.filter(option =>
        option.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Handle option selection
    const handleOptionClick = (option) => {
        if (disabled || loading) return;
        
        const isSelected = tempValue.some(item => item.id === option.id);
        let newTempValue;

        if (isSelected) {
            newTempValue = tempValue.filter(item => item.id !== option.id);
        } else {
            // Check max selections limit
            if (maxSelections && tempValue.length >= maxSelections) {
                return;
            }
            newTempValue = [...tempValue, option];
        }

        setTempValue(newTempValue);
        
        // If showApplyButton is false, trigger onChange immediately (old behavior)
        if (!showApplyButton) {
            onChange(newTempValue);
        }
    };

    // Remove selected option
    const removeOption = (optionToRemove) => {
        if (showApplyButton) {
            const newTempValue = tempValue.filter(item => item.id !== optionToRemove.id);
            setTempValue(newTempValue);
        } else {
            const newValue = value.filter(item => item.id !== optionToRemove.id);
            onChange(newValue);
        }
    };

    // Clear all selections
    const clearAll = () => {
        if (showApplyButton) {
            setTempValue([]);
        } else {
            onChange([]);
        }
    };

    // Apply changes
    const handleApply = () => {
        onChange(tempValue);
        setIsOpen(false);
        setSearchTerm("");
    };

    // Cancel changes
    const handleCancel = () => {
        setTempValue(value);
        setIsOpen(false);
        setSearchTerm("");
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
                setSearchTerm("");
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
                setSearchTerm("");
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen]);

    // Get display text for placeholder
    const getDisplayText = () => {
        if (value.length === 0) return placeholder;
        if (value.length === 1) return `${value.length} carrier selected`;
        return `${value.length} carriers selected`;
    };

    return (
        <div 
            className={`multi-select-dropdown ${className} ${disabled ? 'disabled' : ''} ${loading ? 'loading' : ''}`} 
            ref={dropdownRef}
        >
            {label && (
                <label className="multi-select-label">
                    {label}
                    {maxSelections && (
                        <span className="selection-limit"> (max {maxSelections})</span>
                    )}
                </label>
            )}

            <div
                className={`multi-select-control ${isOpen ? 'open' : ''}`}
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!disabled && !loading) {
                        setIsOpen(!isOpen);
                    }
                }}
                style={{ cursor: disabled || loading ? 'not-allowed' : 'pointer' }}
            >
                <div className="multi-select-value">
                    {showApplyButton ? (
                        // For apply button mode, show count instead of chips
                        <span className="multi-select-placeholder">
                            {tempValue.length === 0 
                                ? placeholder 
                                : `${tempValue.length} carrier${tempValue.length > 1 ? 's' : ''} selected`
                            }
                        </span>
                    ) : (
                        // Original behavior with chips
                        value.length === 0 ? (
                            <span className="multi-select-placeholder">{placeholder}</span>
                        ) : (
                            <div className="selected-items">
                                {value.map((item) => (
                                    <span key={item.id} className="selected-item">
                                        {item.name}
                                        <button
                                            type="button"
                                            className="remove-item"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                removeOption(item);
                                            }}
                                        >
                                            <i className="bi bi-x"></i>
                                        </button>
                                    </span>
                                ))}
                            </div>
                        )
                    )}
                </div>

                <div className="multi-select-actions">
                    {!showApplyButton && value.length > 0 && (
                        <button
                            type="button"
                            className="clear-all-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                clearAll();
                            }}
                        >
                            <i className="bi bi-x-circle"></i>
                        </button>
                    )}
                    <i className={`bi bi-chevron-${isOpen ? 'up' : 'down'} dropdown-arrow`}></i>
                </div>
            </div>

            {isOpen && (
                <div className="multi-select-dropdown-menu">
                    <div className="search-container">
                        <div className="search-input-wrapper">
                            <i className="bi bi-search search-icon"></i>
                            <input
                                type="text"
                                className="search-input"
                                placeholder={searchPlaceholder}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>
                    </div>

                    <div className="options-container">
                        {loading ? (
                            <div className="no-options">Loading...</div>
                        ) : filteredOptions.length === 0 ? (
                            <div className="no-options">
                                {searchTerm ? `No carriers found for "${searchTerm}"` : "No carriers available"}
                            </div>
                        ) : (
                            filteredOptions.map((option) => {
                                const currentValue = showApplyButton ? tempValue : value;
                                const isSelected = currentValue.some(item => item.id === option.id);
                                const isMaxReached = maxSelections && currentValue.length >= maxSelections && !isSelected;
                                
                                return (
                                    <div
                                        key={option.id}
                                        className={`option-item ${isSelected ? 'selected' : ''} ${isMaxReached ? 'disabled' : ''}`}
                                        onClick={() => !isMaxReached && handleOptionClick(option)}
                                        style={{ 
                                            cursor: isMaxReached ? 'not-allowed' : 'pointer',
                                            opacity: isMaxReached ? 0.5 : 1 
                                        }}
                                    >
                                        <div className="option-checkbox">
                                            <input
                                                type="checkbox"
                                                checked={isSelected}
                                                disabled={isMaxReached}
                                                readOnly
                                            />
                                        </div>
                                        <span className="option-text">{option.name}</span>
                                        {isMaxReached && (
                                            <span className="max-reached-indicator">
                                                <i className="bi bi-exclamation-triangle"></i>
                                            </span>
                                        )}
                                    </div>
                                );
                            })
                        )}
                    </div>
                    
                    {showApplyButton && (
                        <div className="multi-select-actions-footer">
                            <button
                                type="button"
                                className="btn-cancel"
                                onClick={handleCancel}
                            >
                                {cancelButtonText}
                            </button>
                            <button
                                type="button"
                                className="btn-apply"
                                onClick={handleApply}
                            >
                                {applyButtonText}
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default MultiSelectDropdown;