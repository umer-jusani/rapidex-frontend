import { cancelableGet } from "@/utils/cancelableGet";
import apiClient from "@/app/api/apiClient";
import {
  delayTracking,
  deleteTracking,
  deleteTrackingId,
  endTracking,
  getPathStepProgress,
  getTracking,
  getTrackingProgress,
  patchTracking,
  postTracking,
} from "../constants/tracking/tracking";
import { createQueryParams } from "@/utils/utils";
import {
  getCountriesConst,
  getStepsConst,
} from "../constants/countries/countries";

// All GET APIs
export const getTrackingApi = async (params) =>
  cancelableGet("tracking", `${getTracking}?${createQueryParams(params)}`);

export const getInvoiceApi = async (params) =>
  cancelableGet("invoice", `/api/invoice?${createQueryParams(params)}`);
export const getInvoiceManifestApi = async (params) =>
  cancelableGet("invoice", `/api/invoice/manifest?${createQueryParams(params)}`);
export const getInvoiceUnsettledApi = async (params) =>
  cancelableGet(
    "invoice",
    `/api/invoice/unsettled?${createQueryParams(params)}`
  );
export const getProgressApi = async () =>
  cancelableGet("progress", getTrackingProgress);

export const updateDeliveryStatusApi = async (data) => {

  console.log("updateDeliveryStatusApi called with data:", data);
  try {
    const response = await apiClient.patch(patchTracking, data);
    window.alert(response.data.message);
    return response.data;
  } catch (error) {
    console.error("Store tracking error:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};
export const getPathStepApi = async (id) => {
  if (!id) return;
  return cancelableGet("pathStep", `${getPathStepProgress}/${id}`);
};

export const getSpecificTrackingApi = async (trackingID) => {
  if (!trackingID) return;
  return cancelableGet("specificTracking", `${getTracking}/${trackingID}`);
};

export const getCountriesApi = async () =>
  cancelableGet("countries", getCountriesConst);

export const getStepsApi = async () => cancelableGet("steps", getStepsConst);

// POST APIs (no cancellation needed)
export const storeTrackingApi = async (data) => {
  try {
    const response = await apiClient.post(postTracking, data);
    window.alert(response.data.message);
    return response.data;
  } catch (error) {
    console.error("Store tracking error:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const addDelayTrackingApi = async (data) => {
  try {
    const response = await apiClient.post(delayTracking, data);
    window.alert(response.data.message);
    return response.data;
  } catch (error) {
    console.error("Delay tracking error:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const addEndTrackingApi = async (data) => {
  try {
    const response = await apiClient.post(endTracking, data);
    window.alert(response.data.message);
    return response.data;
  } catch (error) {
    console.error("End tracking error:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};

export const DeleteTrackingApi = async (data, progress) => {
  try {
    const response = await apiClient.post(deleteTracking, {
      tracking: data,
      progress: progress,
    });
    window.alert(response.data.message);
    return response.data;
  } catch (error) {
    console.error("Delete tracking error:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};


export const deleteSpecificTrackingApi = async (trackingId) => {
  try {
    const response = await apiClient.delete(deleteTrackingId.replace(":tracking_id", trackingId));
    return response.data;
  } catch (error) {
    console.error("Delete tracking error:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};



// export const deleteDeliveryStatusApi = async (id) => {
