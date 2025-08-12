import apiClient from "@/app/api/apiClient";
import { createQueryParams } from "@/utils/utils";
import { ledgerConst } from "../constants/ledger/ledger";

export const storeLedgereApi = async (payload) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${ledgerConst}`;
    const response = await apiClient.post(url, payload);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const addToLedgerApi = async (payload) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${ledgerConst}/add-to-ledger`;
    const response = await apiClient.post(url, payload);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
}
