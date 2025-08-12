'use client'
import { useEffect, useState } from 'react'
import { Dropdown, Form } from 'react-bootstrap'

export default function SelectBoxRB({
  initValue = null,
  name,
  labelTop,
  label,
  items = [],
  error = '',   
  addNew = false,
  styles = {},
  minWidth = '200px',
  required,
  multiSelect = false,
  addHandle = () => {},
  handleChange = () => {},
  disabled = false,
  ...props
}) {
  const [selected, setSelected] = useState(multiSelect ? (initValue || []) : initValue)

  useEffect(() => {
    setSelected(multiSelect ? (initValue || []) : initValue)
  }, [initValue, multiSelect])

  const handleSelect = (value) => {
    if (multiSelect) {
      const newSelected = Array.isArray(selected) ? [...selected] : []
      const index = newSelected.indexOf(value)
      
      if (index > -1) {
        // Remove if already selected
        newSelected.splice(index, 1)
      } else {
        // Add if not selected
        newSelected.push(value)
      }
      
      setSelected(newSelected)
      handleChange({ target: { name, value: newSelected } })
    } else {
      setSelected(value)
      handleChange({ target: { name, value } })
    }
  }

  const removeSelectedItem = (valueToRemove) => {
    if (multiSelect && Array.isArray(selected)) {
      const newSelected = selected.filter(item => item !== valueToRemove)
      setSelected(newSelected)
      handleChange({ target: { name, value: newSelected } })
    }
  }

  const getDisplayText = () => {
    if (multiSelect) {
      if (Array.isArray(selected) && selected.length > 0) {
        if (selected.length === 1) {
          return items.find((i) => i.value === selected[0])?.label || 'Select'
        } else {
          return `${selected.length} items selected`
        }
      }
      return label || 'Select'
    } else {
      return selected
        ? items.find((i) => i.value === selected)?.label || 'Select'
        : label || 'Select'
    }
  }

  return (
    <div style={{ minWidth, ...styles }} {...props}>
      {labelTop && <label className="mb-1 fw-medium">{labelTop}</label>}



      <Dropdown>
        <Dropdown.Toggle
          variant="light"
          id={`dropdown-${name}`}
          disabled={disabled}
          style={{ minWidth }}
          className={error ? 'border-danger' : ''}
        >
            <label>{label}</label>
          {/* {getDisplayText()} */}
        </Dropdown.Toggle>

        <Dropdown.Menu style={{ minWidth }}>

          {/* Add New Option */}
          {addNew && (
            <>
              <Dropdown.Item
                onClick={() => {
                  addHandle(true)
                }}
              >
                ➕ Add New
              </Dropdown.Item>
              <Dropdown.Divider />
            </>
          )}

          {/* Options */}
          {items.length ? (
            items.map((item, idx) => {
              const isSelected = multiSelect 
                ? Array.isArray(selected) && selected.includes(item.value)
                : item.value === selected
              
              return (
                <Dropdown.Item
                  key={idx}
                  onClick={() => handleSelect(item.value)}
                  active={!multiSelect && item.value === selected}
                  className="d-flex align-items-center"
                >
                  <Form.Check
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => {}} // Handled by onClick
                    className="me-2"
                    style={{ pointerEvents: 'none' }}
                  />
                  <span>{item.label}</span>
                </Dropdown.Item>
              )
            })
          ) : (
            <Dropdown.Item disabled>No Options</Dropdown.Item>
          )}
        </Dropdown.Menu>
      </Dropdown>

      {/* Error Text */}
      {error && <small className="text-danger mt-1 d-block">{error}</small>}
    </div>
  )
}
