// utils/cancelableGet.js
import apiClient, { createCancelToken, isCancel } from "@/app/api/apiClient";

const cancelTokens = {};

export const cancelableGet = async (key, url) => {
  try {
    // Cancel previous request under this key
    if (cancelTokens[key]) {
      cancelTokens[key].cancel(`Cancelled previous ${key} request`);
    }

    // Create new token
    const source = createCancelToken();
    cancelTokens[key] = source;

    const response = await apiClient.get(url, {
      cancelToken: source.token,
    });

    return response.data;
  } catch (error) {
    if (isCancel(error)) {
      console.log(`${key} request cancelled:`, error.message);
      return;
    }
    console.error(`${key} fetch error:`, error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};
