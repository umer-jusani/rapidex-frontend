"use client";

import { useState, useEffect, Suspense } from "react";

import InputField from "@/components/generic/form/InputField";
import ResponseModal from "@/components/generic/modal/ResponseModal";
import { useSearchParams } from "next/navigation";
import {
  getRolesApi,
  getSingleUserApi,
  getUsersDropdownApi,
  storeUserApi,
  updateUserApi,
} from "@/app/api/users/userApi";
import { OfficeConstant } from "@/constants/office/office";
import { getBranchTypesApi, getSingleOfficeApi, storeOfficeApi, updateOfficeApi } from "@/app/api/office/officeApi";

const OfficeForm = () => {
  const [formData, setFormData] = useState(OfficeConstant);
  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const searchParams = useSearchParams();
  let id = searchParams.get("id");

  const mapResponseToFormData = (response) => {
    const updatedFormData = { ...OfficeConstant };
    // Shipper
    updatedFormData.office.name.value = response.name || "";
    updatedFormData.office.address.value = response.address || "";
    updatedFormData.office.phoneNumber.value = response.phone_number || "";
    updatedFormData.office.city.value = response.city || "";
    updatedFormData.office.branchType.value = response.branch_type || "";
    return updatedFormData;
  };
  useEffect(() => {
    if (id) {
      retrieveUser(id);
    }
  }, [id]);

  useEffect(() => {
    retrieveDropDowns();
  }, []);

  const retrieveUser = async (id) => {
    try {
      const response = await getSingleOfficeApi(id);
      const updatedData = mapResponseToFormData(response.data);
      setFormData(updatedData);
    } catch (error) {
      console.error("Error retrieving invoice:", error);
    }
  };

  const retrieveDropDowns = async () => {
    try {
      const response = await getBranchTypesApi();
      setFormData((prevData) => ({
        ...prevData,
        office: {
          ...prevData.office,
          branchType: {
            ...prevData.office.branchType,
            options: response.data,
          },
        },
      }));
    } catch (error) {
      console.error("Error fetching dropdowns:", error);
    }
  };

  const handleInputChange = (section, field, value) => {
    setFormData((prevState) => {
      const updatedState = {
        ...prevState,
        [section]: {
          ...prevState[section],
          [field]: {
            ...prevState[section][field],
            value: value,
          },
        },
      };
      return updatedState;
    });
  };

  const validateForm = () => {
    const newErrors = {};

    Object.entries(formData).forEach(([sectionName, sectionFields]) => {
      Object.entries(sectionFields).forEach(([fieldName, fieldData]) => {
        const validation = fieldData.validation;

        if (validation) {
          const value = fieldData?.value ?? ""; // Default to an empty string if value is null or undefined

          if (
            validation.required &&
            typeof value === "string" &&
            !value.trim()
          ) {
            newErrors[`${sectionName}.${fieldName}`] = validation.message;
          } else if (
            validation.pattern &&
            typeof value === "string" &&
            !validation.pattern.test(value)
          ) {
            newErrors[`${sectionName}.${fieldName}`] = validation.message;
          }
        }
      });
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let response = {};

    const payload = {
      office: {},
    };

    Object.entries(formData).forEach(([sectionName, sectionFields]) => {
      let sectionKey = "";

      if (sectionName === "office") {
        sectionKey = "office";
      }

      if (sectionKey) {
        Object.entries(sectionFields).forEach(([fieldName, fieldData]) => {
          if (fieldData.db_field) {
            payload[sectionKey][fieldData.db_field] = fieldData.value;
          }
        });
      }
    });

    if (id) {
      response = await updateOfficeApi(payload, id);
    } else {
      response = await storeOfficeApi(payload);
    }
    if (response?.status == 200) {
      setIsOpen(true);
      setBackendError(false);
    }
    if (response?.status == 500) {
      setIsOpen(true);
      setBackendError(true);
    }
    if (response?.status == 422) {
      const newErrors = {};
      try {
        // Map errors from response.errors to newErrors
        Object.entries(response.errors).forEach(([key, messages]) => {
          newErrors[key] = messages[0];
        });

        Object.entries(formData).forEach(([sectionName, sectionFields]) => {
          console.log("sectionName", sectionName);
          Object.entries(sectionFields).forEach(([fieldName, fieldData]) => {
            const fieldKey = `${sectionName}.${fieldData.frontend_field}`;

            if (response.errors[fieldKey]) {
              newErrors[fieldKey] = response.errors[fieldKey][0]; // Use the first validation message
            }
          });
        });

        setErrors(newErrors);
      } catch (error) {
        console.log("error 12", error);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {isOpen && !backendError && (
        <ResponseModal
          isOpen={isOpen}
          message={
            id ? "Successfully Updated Invoice" : "Successfully Created Invoice"
          }
          type={"success"}
          setIsOpen={setIsOpen}
        />
      )}
      {isOpen && backendError && (
        <ResponseModal isOpen={isOpen} type={"error"} setIsOpen={setIsOpen} />
      )}
      <div className="row p-4 pt-5">
        {formData &&
          Object.entries(formData).map(([sectionName, sectionFields]) => (
            <div key={sectionName} className="col-md-12">
              <div className="card mt-4 p-4">
                <h5
                  className="h5 heading-h5"
                  style={{ textTransform: "capitalize" }}
                >
                  {sectionName.replace(/([A-Z])/g, " $1")}
                </h5>
                <div className="row">
                  {Object.entries(sectionFields).map(([fieldName, fieldData]) =>
                    fieldData.type === "select" ? (
                      <InputField
                        key={`${sectionName}-${fieldName}`}
                        label={fieldName.replace(/([A-Z])/g, " $1")}
                        type="select"
                        value={fieldData.value}
                        setValue={(value) =>
                          handleInputChange(sectionName, fieldName, value)
                        }
                        options={fieldData.options || []}
                        error={
                          errors[`${sectionName}.${fieldData.frontend_field}`]
                        }
                      />
                    ) : (
                      <InputField
                        key={fieldName}
                        label={fieldName.replace(/([A-Z])/g, " $1")}
                        type={fieldData.type}
                        value={fieldData.value}
                        setValue={(value) =>
                          handleInputChange(sectionName, fieldName, value)
                        }
                        readOnly={fieldData.readonly}
                        error={
                          errors[`${sectionName}.${fieldData.frontend_field}`]
                        }
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          ))}
      </div>
      {isOpen && !backendError && (
        <ResponseModal
          isOpen={isOpen}
          airwayBillNo={""}
          message={
            id ? "Successfully Updated Office" : "Successfully Created Office"
          }
          type={"success"}
          setIsOpen={setIsOpen}
        />
      )}
      <button
        className="btn ml-5 mt-3"
        type="submit"
        style={{
          marginBottom: "100px",
          marginLeft: "30px",
          background: "rgb(255, 102, 63)",
        }}
      >
        Submit
      </button>
    </form>
  );
};

const SuspenseWrapper = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <OfficeForm />
  </Suspense>
);

export default SuspenseWrapper;
// export default OfficeForm;
