import apiClient from "@/app/api/apiClient";
import { statementConst } from "../../constants/invoice/statement/statement";
// import { createQueryParams } from "@/utils/utils";

export const storeStatementApi = async (payload, id) => {
  try {
    console.log("Payload in storeStatementApi:", payload);
    const url = `${statementConst}/${id}`;
    const response = await apiClient.post(url, payload);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const getStatementsApi = async (id) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${statementConst}/${id}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const destroyStatementApi = async (id, entityId) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${statementConst}/${id}/${entityId}`;
    const response = await apiClient.delete(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const updateStatementApi = async (payload, id, entityId) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${statementConst}/${id}/${entityId}`;
    const response = await apiClient.put(url, payload);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};
