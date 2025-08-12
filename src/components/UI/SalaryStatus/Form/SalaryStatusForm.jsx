"use client";

import { useState, useEffect, Suspense } from "react";
import InputField from "@/components/generic/form/InputField";
import ResponseModal from "@/components/generic/modal/ResponseModal";
import { useSearchParams } from "next/navigation";
import { salaryStatusConstant } from "@/constants/salaryStatus/salaryStatus";
import {
  getSingleSalaryStatusApi,
  storeSalaryStatusApi,
  updateSalaryStatusApi,
} from "@/app/api/salary-status/salaryStatusApi";

const SalaryStatusForm = () => {
  const [formData, setFormData] = useState(salaryStatusConstant);
  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const searchParams = useSearchParams();
  let id = searchParams.get("id");

  const mapResponseToFormData = (response) => {
    const updatedFormData = { ...salaryStatusConstant };
    updatedFormData.salaryStatus.name.value = response.name || "";
    updatedFormData.salaryStatus.description.value = response.description || "";
    return updatedFormData;
  };

  useEffect(() => {
    if (id) {
      retrieveSalaryStatus(id);
    }
  }, [id]);

  const retrieveSalaryStatus = async (id) => {
    try {
      const response = await getSingleSalaryStatusApi(id);
      const updatedData = mapResponseToFormData(response.data);
      setFormData(updatedData);
    } catch (error) {
      console.error("Error retrieving salary status:", error);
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
      salary_status: {},
    };

    Object.entries(formData).forEach(([sectionName, sectionFields]) => {
      let sectionKey = "";
      if (sectionName === "salaryStatus") {
        sectionKey = "salary_status";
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
      response = await updateSalaryStatusApi(payload.salary_status, id);
    } else {
      response = await storeSalaryStatusApi(payload.salary_status);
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
          message={id ? "Successfully Updated Salary Status" : "Successfully Created Salary Status"}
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
    <SalaryStatusForm />
  </Suspense>
);

export default SuspenseWrapper;