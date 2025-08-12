"use client";

import { useState, useEffect, Suspense } from "react";

import InputField from "@/components/generic/form/InputField";
import ResponseModal from "@/components/generic/modal/ResponseModal";
import { useSearchParams } from "next/navigation";
import { UserConstant } from "@/constants/user/user";
import {
  getBranchesApi,
  getRolesApi,
  getSingleUserApi,
  storeUserApi,
  updateUserApi,
} from "@/app/api/users/userApi";

const UserForm = () => {
  const [formData, setFormData] = useState(UserConstant);
  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const searchParams = useSearchParams();
  let id = searchParams.get("id");

  const mapResponseToFormData = (response) => {
    const updatedFormData = { ...UserConstant };
    updatedFormData.user.name.value = response.user.name || "";
    updatedFormData.user.email.value = response.user.email || "";
    updatedFormData.user.roles.value = response.user.role || "";
    updatedFormData.user.branch.value = response.user.branch || "";
    updatedFormData.user.systemAccess.value = response.user.system_access || "";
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
      const response = await getSingleUserApi(id);
      const updatedData = mapResponseToFormData(response.data);
      setFormData(updatedData);
    } catch (error) {
      console.error("Error retrieving invoice:", error);
    }
  };

  const retrieveDropDowns = async () => {
    try {
      const response = await getRolesApi();
      const response2 = await getBranchesApi();
      setFormData((prevData) => ({
        ...prevData,
        user: {
          ...prevData.user,
          roles: {
            ...prevData.user.roles,
            options: response.data,
          },
          branch: {
            ...prevData.user.branch,
            options: response2.data,
          },
        },
      }));
      console.log("response dropdowns", response);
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
      user: {},
    };

    Object.entries(formData).forEach(([sectionName, sectionFields]) => {
      let sectionKey = "";

      if (sectionName === "user") {
        sectionKey = "user";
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
      response = await updateUserApi(payload, id);
    } else {
      response = await storeUserApi(payload);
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
            id ? "Successfully Updated User" : "Successfully Created User"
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
    <UserForm />
  </Suspense>
);

export default SuspenseWrapper;
// export default UserForm;
