"use client";

import { useState, useEffect, Suspense } from "react";

import InputField from "@/components/generic/form/InputField";
import ResponseModal from "@/components/generic/modal/ResponseModal";
import { useSearchParams } from "next/navigation";
import { getUsersDropdownApi } from "@/app/api/users/userApi";
import { payrollConstant } from "@/constants/payroll/payroll";
import { getSalaryStatusApi, storePayrollApi, getSinglePayrollApi, updatePayrollApi } from "@/app/api/payrolls/payrollApi";

const PayrollForm = () => {
  const [formData, setFormData] = useState(payrollConstant);
  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const searchParams = useSearchParams();
  let id = searchParams.get("id");

  const mapResponseToFormData = (response) => {
    console.log("🚀 ~ mapResponseToFormData ~ response:", response)
    const updatedFormData = { ...payrollConstant };
    // Shipper
    updatedFormData.payroll.user.value = response.user || "";
    updatedFormData.payroll.basicSalary.value = response.basic_salary || "";
    updatedFormData.payroll.netSalary.value = response.net_salary || "";
    updatedFormData.payroll.status.value = response.salary_status || "";
    updatedFormData.payroll.paymentDate.value = response.payment_date || "";
    updatedFormData.payroll.payPeriodStart.value = response.pay_period_start || "";
    updatedFormData.payroll.payPeriodEnd.value = response.pay_period_end || "";
    return updatedFormData;
  };
    useEffect(() => {
      if (id) {
        retrievePayroll(id);
      }
    }, [id]);

  useEffect(() => {
    const fetchDropdowns = async () => {
      try {
        const [usersRes, statusRes] = await Promise.all([
          getUsersDropdownApi(),
          getSalaryStatusApi(),
        ]);
        setFormData((prevData) => ({
          ...prevData,
          payroll: {
            ...prevData.payroll,
            user: {
              ...prevData.payroll.user,
              options: usersRes.data,
            },
            status: {
              ...prevData.payroll.status,
              options: statusRes.data,
            },
          },
        }));
      } catch (error) {
        console.error("Error fetching dropdowns:", error);
      }
    };
    fetchDropdowns();
  }, []);

    const retrievePayroll = async (id) => {
      try {
        const response = await getSinglePayrollApi(id);
        // console.log("🚀 ~ retrievePayroll ~ response:", response)
        const updatedData = mapResponseToFormData(response.data);
        setFormData(updatedData);
      } catch (error) {
        console.error("Error retrieving invoice:", error);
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

  //   const validateForm = () => {
  //     const newErrors = {};

  //     Object.entries(formData).forEach(([sectionName, sectionFields]) => {
  //       Object.entries(sectionFields).forEach(([fieldName, fieldData]) => {
  //         const validation = fieldData.validation;

  //         if (validation) {
  //           const value = fieldData?.value ?? ""; // Default to an empty string if value is null or undefined

  //           if (
  //             validation.required &&
  //             typeof value === "string" &&
  //             !value.trim()
  //           ) {
  //             newErrors[`${sectionName}.${fieldName}`] = validation.message;
  //           } else if (
  //             validation.pattern &&
  //             typeof value === "string" &&
  //             !validation.pattern.test(value)
  //           ) {
  //             newErrors[`${sectionName}.${fieldName}`] = validation.message;
  //           }
  //         }
  //       });
  //     });

  //     setErrors(newErrors);
  //     return Object.keys(newErrors).length === 0;
  //   };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let response = {};

    const payload = {
      payroll: {},
    };

    Object.entries(formData).forEach(([sectionName, sectionFields]) => {
      let sectionKey = "";

      if (sectionName === "payroll") {
        sectionKey = "payroll";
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
      response = await updatePayrollApi(payload.payroll, id);
    } else {
      response = await storePayrollApi(payload.payroll);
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
        // Map errors from response.errors to newErrorsi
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
            id ? "Successfully Updated Payroll" : "Successfully Created Payroll"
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
            id ? "Successfully Updated Payroll" : "Successfully Created Payroll"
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
    <PayrollForm />
  </Suspense>
);

export default SuspenseWrapper;
// export default OfficeForm;
