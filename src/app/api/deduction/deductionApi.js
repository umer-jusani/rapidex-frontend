import apiClient from "@/app/api/apiClient";
import { createQueryParams } from "@/utils/utils";
import { deductionConst } from "@/constants/deduction/deduction"; // Make sure this path is correct

export const getDeductionsApi = async (params) => {
  try {
    const url = `${deductionConst}?${createQueryParams(params)}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching deductions:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const getSingleDeductionApi = async (id) => {
  try {
    const url = `${deductionConst}/${id}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching deduction:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const storeDeductionApi = async (data) => {
  try {
    const response = await apiClient.post(deductionConst, data);
    return response.data;
  } catch (error) {
    console.error("Error creating deduction:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const updateDeductionApi = async (data, id) => {
  try {
    const response = await apiClient.put(`${deductionConst}/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating deduction:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const destroyBulkDeductionApi = async (ids) => {
  try {
    const url = `${deductionConst}/bulk-delete`;
    const response = await apiClient.post(url, { ids });
    return response.data;
  } catch (error) {
    console.error("Error deleting deductions:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};