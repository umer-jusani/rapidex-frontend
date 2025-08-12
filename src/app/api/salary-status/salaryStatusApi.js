import apiClient from "@/app/api/apiClient";
import { createQueryParams } from "@/utils/utils";
import { salaryStatusConst } from "../constants/salary-status/salaryStatus";

export const getSalaryStatusesApi = async (params) => {
  try {
    const url = `${salaryStatusConst}?${createQueryParams(params)}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching salary statuses:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const getSingleSalaryStatusApi = async (id) => {
  try {
    const url = `${salaryStatusConst}/${id}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching salary status:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const storeSalaryStatusApi = async (data) => {
  try {
    const response = await apiClient.post(salaryStatusConst, data);
    return response.data;
  } catch (error) {
    console.error("Error creating salary status:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const updateSalaryStatusApi = async (data, id) => {
  try {
    const response = await apiClient.put(`${salaryStatusConst}/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating salary status:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const destroyBulkSalaryStatusApi = async (ids) => {
  try {
    const url = `${salaryStatusConst}/bulk-delete`;
    const response = await apiClient.post(url, { ids });
    return response.data;
  } catch (error) {
    console.error("Error deleting salary statuses:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};