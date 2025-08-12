import apiClient from "@/app/api/apiClient";
import { createQueryParams } from "@/utils/utils";
import { allowanceConst } from "../constants/allowance/allowance"; // Make sure this path is correct

export const getAllowancesApi = async (params) => {
  try {
    const url = `${allowanceConst}?${createQueryParams(params)}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching allowances:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const getAllowancesDropdownApi = async () => {
  try {
    const url = `${allowanceConst}-types/dropdown`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching allowances:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const getSingleAllowanceApi = async (id) => {
  try {
    const url = `${allowanceConst}/${id}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching allowance:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const storeAllowanceApi = async (data) => {
  try {
    const response = await apiClient.post(allowanceConst, data);
    return response.data;
  } catch (error) {
    console.error("Error creating allowance:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const updateAllowanceApi = async (data, id) => {
  try {
    const response = await apiClient.put(`${allowanceConst}/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating allowance:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const destroyBulkAllowanceApi = async (ids) => {
  try {
    const url = `${allowanceConst}/bulk-delete`;
    const response = await apiClient.post(url, { ids });
    return response.data;
  } catch (error) {
    console.error("Error deleting allowances:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};