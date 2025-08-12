import apiClient from "@/app/api/apiClient";
import { createQueryParams } from "@/utils/utils";
import { payrollConst } from "../constants/payrolls/payrolls";
import { salaryStatusConst } from "../constants/salary-status/salaryStatus";

export const getSalaryStatusApi = async (params) => {
  try {
    const url = `${salaryStatusConst}?${createQueryParams(params)}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const getPayrollsApi = async (params) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${payrollConst}?${createQueryParams(params)}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const getPayrollsDropdownApi = async () => {
  try {
    const response = await apiClient.get(`${payrollConst}/dropdown`);
    return response.data;
  } catch (error) {
    console.error("Error fetching payroll dropdown:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const updatePayrollApi = async (data, id) => {
  try {
    const response = await apiClient.put(`${payrollConst}/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const storePayrollApi = async (data) => {
  try {
    const response = await apiClient.post(payrollConst, data);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const getSinglePayrollApi = async (id) => {
  try {
    const url = `${payrollConst}/${id}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

// export const destroyPayrollApi = async (id) => {
//   try {
//     const url = `${payrollConst}/${id}`;
//     const response = await apiClient.delete(url);
//     return response.data;
//   } catch (error) {
//     console.error("Error during login:", error);
//     return error.response?.data || { message: "An unknown error occurred." };
//   }
// };

export const destroyBulkPayrollApi = async (ids) => {
  try {
    const url = `${payrollConst}/bulk-delete`;
    const response = await apiClient.post(url, { ids });
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};
