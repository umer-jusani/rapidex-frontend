"use client";

import {
  getInvoiceDropdownApi,
  getLatestPackageIdentifier,
  getSingleInvoiceApi,
  initCSRF,
  retrieveSenderDetailOfReference,
  storeInvoiceApi,
  updateInvoiceApi,
} from "@/app/api/invoice/invoiceApi";
import {
  dropdownMappingsFunc,
  InvoiceConstant,
  receiverFields,
  shipmentInfoFields,
  shipperFields,
} from "@/constants/Invoice/invoicePreValue";
import ResponseModal from "@/components/generic/modal/ResponseModal";
import InputField from "@/components/generic/form/InputField";
import { LabelConstant } from "@/constants/Invoice/label";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { InvoiceConstantPreValue } from "@/constants/Invoice/invoicePreValue";

const InvoiceForm = ({ page, title }) => {
  const [formData, setFormData] = useState(
    page === "invoice" ? InvoiceConstantPreValue : LabelConstant
  );
  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [trackingValues, setTrackingValues] = useState({
    shipperReference: "",
    dutiableStatus: "",
    packageType: "",
  });

  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  // ✅ Generate Dynamic Tracking ID Function
  const generateDynamicTrackingID = async (label, value) => {
    console.log("🚀 ~ generateDynamicTrackingID ~ label:", label, value);

    // ✅ Check if airway bill is readonly - if so, don't generate tracking ID
    if (formData?.shipmentInfo?.airwayBillNo?.readonly) {
      console.log("Airway bill is readonly, skipping tracking ID generation");
      return;
    }

    // Process all three required fields for tracking ID generation
    if (
      label === "reference" ||
      label === "dutiable Status" ||
      label === "package Type"
    ) {
      let trackingValue;

      // Handle different field types and extract appropriate values
      if (label === "reference") {
        // ✅ Use account_no instead of id for shipper reference
        trackingValue = value.account_no || value.id || value;
        console.log(
          "Shipper Reference - account_no:",
          value.account_no,
          "id:",
          value.id
        );
      } else if (label === "dutiable Status") {
        // Map dutiable status to specific codes
        if (value.name) {
          const statusName = value.name.toUpperCase();
          if (statusName.includes("DDU")) {
            trackingValue = "U";
          } else if (statusName.includes("DDP")) {
            trackingValue = "P";
          } else {
            trackingValue = value.name.charAt(0).toUpperCase();
          }
        } else {
          trackingValue = value.id || value;
        }
      } else if (label === "package Type") {
        // Map package type to specific codes
        if (value.name) {
          const packageName = value.name.toUpperCase();
          if (packageName.includes("FLYER")) {
            trackingValue = "F";
          } else if (packageName.includes("CARTON")) {
            trackingValue = "C";
          } else if (packageName.includes("ENVELOPE")) {
            trackingValue = "E";
          } else {
            trackingValue = value.name.charAt(0).toUpperCase();
          }
        } else {
          trackingValue = value.id || value;
        }
      }

      console.log(`Mapped ${label} to tracking value:`, trackingValue);

      setTrackingValues((prev) => ({
        ...prev,
        ...(label === "reference" && { shipperReference: trackingValue }),
        ...(label === "dutiable Status" && { dutiableStatus: trackingValue }),
        ...(label === "package Type" && { packageType: trackingValue }),
      }));

      // Only call retrieveSenderByReference for the reference field
      if (label === "reference") {
        const referenceForApi = value.id || value.account_no || value;
        await retrieveSenderByReference(referenceForApi);
      }
    }
  };

  // ✅ Assign Fields Helper Function
  const assignFields = (fields, source, mapping) => {
    const updatedFields = { ...fields };

    for (const [key, sourceKey] of Object.entries(mapping)) {
      updatedFields[key] = {
        ...updatedFields[key],
        value: source?.[sourceKey] || "",
      };
    }

    return updatedFields;
  };

  // ✅ Initialize CSRF
  useEffect(() => {
    initCSRF();
  }, []);

  // ✅ Load Dropdowns and Package Identifier
  useEffect(() => {
    const fetchDropdowns = async () => {
      await retrieveDropDowns();
      await latestPackageIdentifier();
    };
    fetchDropdowns();
  }, []);

  // ✅ Load Invoice Data in Edit Mode
  useEffect(() => {
    if (id) {
      retrieveInvoice(id);
    }
  }, [id]);

  // ✅ Generate Tracking ID when Values Change
  useEffect(() => {
    // Don't generate tracking ID if airway bill is readonly
    if (formData?.shipmentInfo?.airwayBillNo?.readonly) {
      return;
    }

    if (
      !trackingValues.shipperReference ||
      !trackingValues.dutiableStatus ||
      !trackingValues.packageType
    )
      return;

    let weightType = "";

    // Get current values from form data
    const currentDimension = formData.shipmentInfo.dimension?.value;
    const currentWeight = formData.shipmentInfo.weight?.value;
    const currentPackageId = formData.shipmentInfo.packageIdentifier?.value;

    console.log("Current form values:", {
      dimension: currentDimension,
      weight: currentWeight,
      packageId: currentPackageId,
    });

    // Convert to numbers for comparison
    const dimensionNum = parseFloat(currentDimension) || 0;
    const weightNum = parseFloat(currentWeight) || 0;

    weightType = dimensionNum > weightNum ? "V" : "G";

    console.log(
      `Weight comparison: ${dimensionNum} > ${weightNum} = ${weightType}`
    );

    const trackingId = `RPX${trackingValues.shipperReference}${trackingValues.dutiableStatus}${trackingValues.packageType}${weightType}${currentPackageId}`;

    console.log("Generated tracking ID:", trackingId);

    setFormData((prevData) => ({
      ...prevData,
      shipmentInfo: {
        ...prevData.shipmentInfo,
        airwayBillNo: {
          ...prevData.shipmentInfo.airwayBillNo,
          value: trackingId,
          readonly: false,
        },
        ...(trackingValues.shipperReference && {
          accountNo: {
            ...prevData.shipmentInfo.accountNo,
            value: trackingValues.shipperReference,
          },
        }),
      },
    }));
  }, [
    trackingValues.shipperReference,
    trackingValues.dutiableStatus,
    trackingValues.packageType,
    formData?.shipmentInfo?.dimension?.value,
    formData?.shipmentInfo?.weight?.value,
    formData?.shipmentInfo?.packageIdentifier?.value,
    formData?.shipmentInfo?.airwayBillNo?.readonly,
  ]);

  // ✅ Retrieve Dropdowns
  const retrieveDropDowns = async () => {
    try {
      const response = await getInvoiceDropdownApi();
      const data = response.data;

      const formatOptions = (options) => options || [];
      const dropdownMappings = dropdownMappingsFunc(data);

      setFormData((prev) => {
        const updatedForm = { ...prev };

        Object.entries(dropdownMappings).forEach(([path, value]) => {
          const keys = path.split(".");
          const [section, field] = keys;
          updatedForm[section] = {
            ...updatedForm[section],
            [field]: {
              ...updatedForm[section][field],
              options: formatOptions(value),
            },
          };
        });

        return updatedForm;
      });
    } catch (error) {
      console.error("Error fetching dropdowns:", error);
    }
  };

  // ✅ Retrieve Sender by Reference
  const retrieveSenderByReference = async (reference) => {
    try {
      const response = await retrieveSenderDetailOfReference(reference);
      setFormData((prevFormData) => ({
        ...prevFormData,
        shipper: assignFields(
          prevFormData.shipper,
          response.shipper,
          shipperFields
        ),
      }));
    } catch (error) {
      console.error("Error retrieving sender by reference:", error);
    }
  };

  // ✅ Get Latest Package Identifier
  const latestPackageIdentifier = async () => {
    try {
      const response = await getLatestPackageIdentifier();
      setFormData((prevData) => ({
        ...prevData,
        shipmentInfo: {
          ...prevData.shipmentInfo,
          packageIdentifier: {
            ...prevData.shipmentInfo.packageIdentifier,
            value: response.data.packageIdentifier,
          },
        },
      }));
    } catch (error) {
      console.error("Error fetching latest package identifier:", error);
    }
  };

  // ✅ Map Response to Form Data
  const mapResponseToFormData = (response) => {
    setFormData((prevFormData) => {
      const updatedFormData = { ...prevFormData };

      // Map shipper data
      if (response?.shipper) {
        Object.entries(shipperFields).forEach(([key, sourceKey]) => {
          if (
            response?.shipper[sourceKey] !== undefined &&
            updatedFormData.shipper[key]
          ) {
            if (
              key === "country" &&
              typeof response?.shipper[sourceKey] === "object"
            ) {
              updatedFormData.shipper[key] = {
                ...updatedFormData.shipper[key],
                value: response?.shipper[sourceKey],
              };
            } else {
              updatedFormData.shipper[key] = {
                ...updatedFormData.shipper[key],
                value: response?.shipper[sourceKey] || "",
              };
            }
          }
        });
      }

      // Map receiver data
      if (response.receiver) {
        Object.entries(receiverFields).forEach(([key, sourceKey]) => {
          if (
            response.receiver[sourceKey] !== undefined &&
            updatedFormData.receiver[key]
          ) {
            if (
              key === "country" &&
              typeof response.receiver[sourceKey] === "object"
            ) {
              updatedFormData.receiver[key] = {
                ...updatedFormData.receiver[key],
                value: response.receiver[sourceKey],
              };
            } else {
              updatedFormData.receiver[key] = {
                ...updatedFormData.receiver[key],
                value: response.receiver[sourceKey] || "",
              };
            }
          }
        });
      }

      // Map shipment info data
      if (response.shipper_info) {
        Object.entries(shipmentInfoFields).forEach(([key, sourceKey]) => {
          if (
            response.shipper_info[sourceKey] !== undefined &&
            updatedFormData.shipmentInfo[key]
          ) {
            if (
              typeof response.shipper_info[sourceKey] === "object" &&
              response.shipper_info[sourceKey] !== null
            ) {
              updatedFormData.shipmentInfo[key] = {
                ...updatedFormData.shipmentInfo[key],
                value: response.shipper_info[sourceKey],
              };
            } else {
              updatedFormData.shipmentInfo[key] = {
                ...updatedFormData.shipmentInfo[key],
                value: response.shipper_info[sourceKey] || "",
              };
            }
          }
        });

        // Handle special case for shipper_reference
        if (
          response.shipper_info.shipper_reference &&
          updatedFormData.shipmentInfo.reference
        ) {
          updatedFormData.shipmentInfo.reference = {
            ...updatedFormData.shipmentInfo.reference,
            value: response.shipper_info.shipper_reference,
          };

          // Set tracking values for generating new tracking ID (only for TEMP- IDs)
          const trackingId = response.tracking_id
            ? response.tracking_id.toString()
            : "";
          if (trackingId.startsWith("TEMP-")) {
            setTrackingValues((prev) => ({
              ...prev,
              shipperReference:
                response.shipper_info.shipper_reference.account_no ||
                response.shipper_info.shipper_reference.id,
            }));
          }
        }
      }

      // Handle tracking_id mapping with readonly logic
      if (response.tracking_id && updatedFormData.shipmentInfo.airwayBillNo) {
        const trackingId = response.tracking_id.toString();

        if (!trackingId.startsWith("TEMP-")) {
          // For valid tracking IDs, populate the field and make it readonly
          updatedFormData.shipmentInfo.airwayBillNo = {
            ...updatedFormData.shipmentInfo.airwayBillNo,
            value: response.tracking_id,
            readonly: true,
          };
          console.log(
            "Valid tracking ID set as readonly:",
            response.tracking_id
          );
        } else {
          // For TEMP- tracking IDs, keep the field empty and editable
          updatedFormData.shipmentInfo.airwayBillNo = {
            ...updatedFormData.shipmentInfo.airwayBillNo,
            value: "",
            readonly: false,
          };
          console.log(
            "TEMP tracking ID detected, will generate new tracking ID"
          );
        }
      }

      // Map package_identifier if it exists
      if (
        response.package_identifier &&
        updatedFormData.shipmentInfo.packageIdentifier
      ) {
        updatedFormData.shipmentInfo.packageIdentifier = {
          ...updatedFormData.shipmentInfo.packageIdentifier,
          value: response.package_identifier,
        };
      }

      // Map payment info data
      if (response.payment_info && updatedFormData.paymentInfo) {
        const totalFreight = response.payment_info.total_freight || 0;
        const pickupCharges = response.payment_info.pickup_charges || 0;
        const receivedAmount = response.payment_info.received_amount || 0;

        if (updatedFormData.paymentInfo.totalFreight) {
          updatedFormData.paymentInfo.totalFreight = {
            ...updatedFormData.paymentInfo.totalFreight,
            value: totalFreight,
          };
        }

        if (updatedFormData.paymentInfo.pickupCharges) {
          updatedFormData.paymentInfo.pickupCharges = {
            ...updatedFormData.paymentInfo.pickupCharges,
            value: pickupCharges,
          };
        }

        if (updatedFormData.paymentInfo.receivedAmount) {
          updatedFormData.paymentInfo.receivedAmount = {
            ...updatedFormData.paymentInfo.receivedAmount,
            value: receivedAmount,
          };
        }

        if (updatedFormData.paymentInfo.totalAmount) {
          updatedFormData.paymentInfo.totalAmount = {
            ...updatedFormData.paymentInfo.totalAmount,
            value: totalFreight + pickupCharges,
          };
        }

        if (updatedFormData.paymentInfo.balance) {
          updatedFormData.paymentInfo.balance = {
            ...updatedFormData.paymentInfo.balance,
            value: totalFreight + pickupCharges - receivedAmount,
          };
        }

        // Handle currency if it exists
        if (
          response.payment_info.invoice_currency &&
          updatedFormData.shipmentInfo.currency
        ) {
          updatedFormData.shipmentInfo.currency = {
            ...updatedFormData.shipmentInfo.currency,
            value: response.payment_info.invoice_currency,
          };
        }
      }

      // Trigger shipper data population for valid tracking IDs
      if (response.shipper_info?.shipper_reference) {
        const trackingId = response.tracking_id
          ? response.tracking_id.toString()
          : "";
        if (!trackingId.startsWith("TEMP-")) {
          setTimeout(() => {
            retrieveSenderByReference(
              response.shipper_info.shipper_reference.id ||
                response.shipper_info.shipper_reference.account_no
            );
          }, 100);
        }
      }

      return updatedFormData;
    });
  };

  // ✅ Retrieve Invoice
  const retrieveInvoice = async (id) => {
    try {
      const response = await getSingleInvoiceApi(id);
      console.log("API Response:", response.data);
      mapResponseToFormData(response.data);
    } catch (error) {
      console.error("Error retrieving invoice:", error);
    }
  };

  // ✅ Handle Input Change
  const handleInputChange = (section, field, value) => {
    setFormData((prevState) => {
      const updatedState = {
        ...prevState,
        [section]: {
          ...prevState[section],
          [field]: {
            ...prevState[section][field],
            value,
          },
        },
      };

      // Auto-calculate totalAmount when totalFreight or pickupCharges change
      if (
        section === "paymentInfo" &&
        (field === "totalFreight" || field === "pickupCharges")
      ) {
        const totalFreight =
          field === "totalFreight"
            ? parseFloat(value) || 0
            : parseFloat(updatedState.paymentInfo.totalFreight?.value) || 0;
        const pickupCharges =
          field === "pickupCharges"
            ? parseFloat(value) || 0
            : parseFloat(updatedState.paymentInfo.pickupCharges?.value) || 0;

        updatedState.paymentInfo.totalAmount = {
          ...updatedState.paymentInfo.totalAmount,
          value: totalFreight + pickupCharges,
        };

        // Also update balance when totalAmount changes
        const receivedAmount =
          parseFloat(updatedState.paymentInfo.receivedAmount?.value) || 0;
        updatedState.paymentInfo.balance = {
          ...updatedState.paymentInfo.balance,
          value: totalFreight + pickupCharges - receivedAmount,
        };
      }

      // Auto-calculate balance when receivedAmount changes
      if (section === "paymentInfo" && field === "receivedAmount") {
        const totalAmount =
          parseFloat(updatedState.paymentInfo.totalAmount?.value) || 0;
        const receivedAmount = parseFloat(value) || 0;

        updatedState.paymentInfo.balance = {
          ...updatedState.paymentInfo.balance,
          value: totalAmount - receivedAmount,
        };
      }

      return updatedState;
    });
  };

  // ✅ Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      shipper: {},
      receiver: {},
      shipmentInfo: {},
      paymentInfo: {},
    };

    Object.entries(formData).forEach(([sectionName, sectionFields]) => {
      Object.entries(sectionFields).forEach(([fieldName, fieldData]) => {
        if (fieldData.db_field) {
          payload[sectionName][fieldData.db_field] = fieldData.value;
        }
      });
    });

    let response = {};
    if (id) {
      response = await updateInvoiceApi(payload, id);
    } else {
      response = await storeInvoiceApi(payload, { mode: page });
    }

    if (response?.status === 200) {
      setIsOpen(true);
      setIsSubmitting(true);
      setBackendError(false);
    } else if (response?.status === 500) {
      setIsSubmitting(false);
      setIsOpen(true);
      setBackendError(true);
    } else if (response?.status === 422) {
      console.error("Validation errors:", response.errors);
      const newErrors = {};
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
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
    >
      {isOpen && !backendError && (
        <ResponseModal
          isOpen={isOpen}
          airwayBillNo={formData?.shipmentInfo?.airwayBillNo}
          page="user"
          message={
            id ? "Successfully Updated Invoice" : "Successfully Created Invoice"
          }
          type={"success"}
          setIsOpen={setIsOpen}
        />
      )}
      {isOpen && backendError && (
        <ResponseModal
          isOpen={isOpen}
          airwayBillNo={formData?.shipmentInfo?.airwayBillNo}
          type={"error"}
          setIsOpen={setIsOpen}
        />
      )}
      <div className="row p-4 pt-5">
        {formData &&
          Object.entries(formData).map(([sectionName, sectionFields]) => (
            <div
              key={sectionName}
              className={`${
                sectionName === "shipmentInfo" && page === "label"
                  ? "col-md-12"
                  : "col-md-6"
              }`}
            >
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
                        setValue={(value, label, fnName) => {
                          handleInputChange(sectionName, fieldName, value);
                          generateDynamicTrackingID(label, value);
                        }}
                        options={fieldData.options || []}
                        readOnly={fieldData.readonly}
                        showClearIcon={!fieldData.readonly}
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
                        showClearIcon={!fieldData.readonly}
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
        disabled={isSubmitting}
      >
        Submit
      </button>
    </form>
  );
};

const SuspenseWrapper = ({ page }) => (
  <Suspense fallback={<div>Loading...</div>}>
    <InvoiceForm page={page} />
  </Suspense>
);

export default SuspenseWrapper;
