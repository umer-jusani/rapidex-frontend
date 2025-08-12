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
import { getRoles, getSingleUserConst, getUsersDropdown, usersConst } from "../constants/users/users";
import { getOfficeBranchTypes, getOfficeConst } from "../constants/office/office";

export const getOfficeApi = async (params) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${getOfficeConst}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login has been occured:", error);
    return error.response?.data || { message: "An unknown error occurred. 23444" };
  }
};

export const getBranchTypesApi = async (params) => {
    try {
      // await apiClient.get("/sanctum/csrf-cookie");
      const url = `${getOfficeBranchTypes}?${createQueryParams(params)}`;
      const response = await apiClient.get(url);
      return response.data;
    } catch (error) {
      console.error("Error during login:", error);
      return error.response?.data || { message: "An unknown error occurred." };
    }
  };




export const getSingleOfficeApi = async (id) => {
    try {
      // await apiClient.get("/sanctum/csrf-cookie");
      const url = `${getOfficeConst}/${id}`;
      const response = await apiClient.get(url);
      return response.data;
    } catch (error) {
      console.error("Error during login:", error);
      return error.response?.data || { message: "An unknown error occurred." };
    }
  };





export const updateOfficeApi = async (payload, id) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${getOfficeConst}/${id}`;
    const response = await apiClient.put(url, payload);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};



export const storeOfficeApi = async (payload, id) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${getOfficeConst}`;
    const response = await apiClient.post(url, payload);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};
