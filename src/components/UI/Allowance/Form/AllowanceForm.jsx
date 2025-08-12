"use client";

import { useState, useEffect, Suspense } from "react";
import InputField from "@/components/generic/form/InputField";
import ResponseModal from "@/components/generic/modal/ResponseModal";
import { useSearchParams } from "next/navigation";
import { allowanceConstant } from "@/constants/allowance/allowance";
import {
  getSingleAllowanceApi,
  storeAllowanceApi,
  updateAllowanceApi,
  getAllowancesDropdownApi
} from "@/app/api/allowance/allowanceApi";
import { getPayrollsDropdownApi } from "@/app/api/payrolls/payrollApi";

const AllowanceForm = () => {
  const [formData, setFormData] = useState(allowanceConstant);
  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const searchParams = useSearchParams();
  let id = searchParams.get("id");

  // Map API response to form data
  const mapResponseToFormData = (response) => {
    console.log("🚀 ~ mapResponseToFormData ~ response:", response)
    const updatedFormData = { ...allowanceConstant };
    updatedFormData.allowance.payroll.value = response.payroll || "";
    updatedFormData.allowance.type.value = response.allowance_type || "";
    updatedFormData.allowance.amount.value = response.amount || "";
    updatedFormData.allowance.description.value = response.description || "";
    return updatedFormData;
  };

  // Fetch dropdowns for user and payroll
  useEffect(() => {
    const fetchDropdowns = async () => {
      try {
        const [payrollsRes, allowancesRes] = await Promise.all([
          getPayrollsDropdownApi(),
          getAllowancesDropdownApi()
        ]);
        setFormData((prevData) => ({
          ...prevData,
          allowance: {
            ...prevData.allowance,
            payroll: {
              ...prevData.allowance.payroll,
              options: payrollsRes.data,
            },
            type: {
              ...prevData.allowance.type,
              options: allowancesRes.data,
            },
          },
        }));
         if (id) {
        retrieveAllowance(id);
      }
      } catch (error) {
        console.error("Error fetching dropdowns:", error);
      }
    };
    fetchDropdowns();
  }, []);

  // Fetch allowance if editing
  // useEffect(() => {
  //   if (id) {
  //     retrieveAllowance(id);
  //   }
  // }, [id]);

  const retrieveAllowance = async (id) => {
    try {
      const response = await getSingleAllowanceApi(id);
      const updatedData = mapResponseToFormData(response.data);
      setFormData(updatedData);
    } catch (error) {
      console.error("Error retrieving allowance:", error);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    let response = {};

    const payload = {
      allowance: {},
    };

    Object.entries(formData).forEach(([sectionName, sectionFields]) => {
      let sectionKey = "";
      if (sectionName === "allowance") {
        sectionKey = "allowance";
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
      response = await updateAllowanceApi(payload.allowance, id);
    } else {
      response = await storeAllowanceApi(payload.allowance);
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
        Object.entries(response.errors).forEach(([key, messages]) => {
          newErrors[key] = messages[0];
        });

        Object.entries(formData).forEach(([sectionName, sectionFields]) => {
          Object.entries(sectionFields).forEach(([fieldName, fieldData]) => {
            const fieldKey = `${sectionName}.${fieldData.frontend_field}`;
            if (response.errors[fieldKey]) {
              newErrors[fieldKey] = response.errors[fieldKey][0];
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
          message={id ? "Successfully Updated Allowance" : "Successfully Created Allowance"}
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
    <AllowanceForm />
  </Suspense>
);

export default SuspenseWrapper;