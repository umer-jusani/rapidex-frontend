import apiClient from "@/app/api/apiClient";
import { createQueryParams } from "@/utils/utils";
import { getCountriesConst } from "../constants/countries/countries";

export const getCountriesApi = async (params) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const url = `${getCountriesConst}?${createQueryParams(params)}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};
