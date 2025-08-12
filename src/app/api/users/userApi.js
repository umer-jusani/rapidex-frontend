import apiClient from "@/app/api/apiClient";
import { createQueryParams } from "@/utils/utils";
import {
  getInvoiceDropdown,
  invoiceBulkConst,
  invoiceBulkUploadConst,
  invoiceCloneConst,
  invoiceConst,
  invoiceManifestExportConst,
} from "../constants/invoice/invoice";
import { getBranches, getRoles, getSingleUserConst, getUsersDropdown, usersConst } from "../constants/users/users";

export const getUsersDropdownApi = async (params) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${getUsersDropdown}?${createQueryParams(params)}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const getRolesApi = async (params) => {
    try {
      // await apiClient.get("/sanctum/csrf-cookie");
      const url = `${getRoles}?${createQueryParams(params)}`;
      const response = await apiClient.get(url);
      return response.data;
    } catch (error) {
      console.error("Error during login:", error);
      return error.response?.data || { message: "An unknown error occurred." };
    }
  };

  export const getBranchesApi = async (params) => {
    try {
      // await apiClient.get("/sanctum/csrf-cookie");
      const url = `${getBranches}?${createQueryParams(params)}`;
      const response = await apiClient.get(url);
      return response.data;
    } catch (error) {
      console.error("Error during login:", error);
      return error.response?.data || { message: "An unknown error occurred." };
    }
  };

export const getUsersApi = async (params) => {
  try {
    console.log("params 123", createQueryParams(params));
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${usersConst}?${createQueryParams(params)}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};


export const getSingleUserApi = async (id) => {
    try {
      // await apiClient.get("/sanctum/csrf-cookie");
      const url = `${getSingleUserConst}/${id}`;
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

export const storeUserApi = async (payload) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${usersConst}`;
    const response = await apiClient.post(url, payload);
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
    const blob = new Blob([response.data], { type: response.headers["content-type"] });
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

export const updateUserApi = async (payload, id) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${usersConst}/${id}`;
    const response = await apiClient.put(url, payload);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};
