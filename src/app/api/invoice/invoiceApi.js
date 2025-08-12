import apiClient from "@/app/api/apiClient";
import { createQueryParams } from "@/utils/utils";
import {
  getInvoiceDropdown,
  getSingleInvoiceConst,
  invoiceBulkConst,
  invoiceBulkUploadConst,
  invoiceCloneConst,
  invoiceConst,
  invoiceManifestExportConst,
  senderDetailByReference,
} from "../constants/invoice/invoice";

export const getInvoiceDropdownApi = async (params) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${getInvoiceDropdown}?${createQueryParams(params)}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const initCSRF = async () => {
  // await apiClient.get('/sanctum/csrf-cookie');
};


export const getInvoiceApi = async (params) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${getSingleInvoiceConst}?${createQueryParams(params)}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const getClientApi = async (params) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `api/clients?${createQueryParams(params)}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const storeInvoiceApi = async (payload, mode) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${invoiceConst}`;
    const response = await apiClient.post(url, { ...payload, mode });
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};


export const getSingleInvoiceApi = async (id) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `/api/invoice/${id}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};



export const getLatestPackageIdentifier = async () => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `/api/package-identifier`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};


export const destroyInvoiceApi = async (id) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${invoiceConst}/${id}`;
    const response = await apiClient.delete(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const uploadBulkInvoiceApi = async (payload) => {
  try {
    console.log("1", payload);
    // await apiClient.get("/sanctum/csrf-cookie");
    console.log("2");

    const url = `${invoiceBulkUploadConst}`;
    console.log("3");

    const response = await apiClient.post(url, payload);
    console.log("4");

    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const destroyBulkInvoiceApi = async (ids) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const payload = {
      trackingIds: ids,
    };
    const url = `${invoiceBulkConst}`;
    const response = await apiClient.post(url, payload);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const exportMinifiedApi = async (trackingIds) => {
  try {
    // Ensure CSRF token is retrieved
    // await apiClient.get("/sanctum/csrf-cookie");

    const url = `${invoiceManifestExportConst}`;
    const payload = {
      selectedInvoices: trackingIds,
    };

    // Configure API call to handle blob response
    const response = await apiClient.post(url, payload, {
      responseType: "blob", // Important for handling file downloads
    });

    // Create a URL for the downloaded file
    const blob = new Blob([response.data], {
      type: response.headers["content-type"],
    });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = `invoices_${new Date().toISOString()}.xlsx`; // Set file name
    link.click();

    // Clean up the URL object
    window.URL.revokeObjectURL(link.href);
  } catch (error) {
    console.error("Error during export:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const cloneInvoiceApi = async (id, noOfCLones) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${invoiceCloneConst}`;
    const payload = {
      trackingID: id,
      numberOfClone: noOfCLones,
    };
    const response = await apiClient.post(url, payload);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const updateInvoiceApi = async (payload, id) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${invoiceConst}/${id}`;
    const response = await apiClient.put(url, payload);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};



export const retrieveSenderDetailOfReference = async (senderDetailByReferenceID) => {
  try {
    const url = `${senderDetailByReference}/${senderDetailByReferenceID}`;
    // const url = `${senderDetailByReference}/0021`;
    const response = await apiClient.get(url);
    return response.data.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};
