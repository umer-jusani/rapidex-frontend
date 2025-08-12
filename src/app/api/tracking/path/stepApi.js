import apiClient from "../../apiClient";

export const storeStepApi = async (cardID, data) => {
    try {
        const url = `/api/step`;
        const response = await apiClient.post(url, { "path_id": cardID, "progress_id": data });
        // window.alert(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Error during login:", error);
        return error.response?.data || { message: "An unknown error occurred." };
    }
};


export const updateStepApi = async (stepId, days) => {
    try {
        const url = `/api/step-days`;
        const response = await apiClient.put(url, { "stepId": stepId, "days": days });
        // window.alert(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Error during login:", error);
        return error.response?.data || { message: "An unknown error occurred." };
    }
};


export const updateStepCountryApi = async (stepId, country) => {
    try {
        const url = `/api/step-country`;
        const response = await apiClient.put(url, { "stepId": stepId, "country": country });
        // window.alert(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Error during login:", error);
        return error.response?.data || { message: "An unknown error occurred." };
    }
};


export const retrievePathApi = async (data) => {
    try {
        const url = `/api/path`;
        const response = await apiClient.get(url, data);
        // window.alert(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Error during login:", error);
        return error.response?.data || { message: "An unknown error occurred." };
    }
};




export const deleteStepApi = async (id) => {
    try {
        const url = `/api/step/${id}`;
        const response = await apiClient.delete(url);
        // window.alert(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Error during login:", error);
        return error.response?.data || { message: "An unknown error occurred." };
    }
};

export const updatePathNameApi = async (id, data) => {
    try {
        const url = `/api/path/${id}`;
        const response = await apiClient.put(url, { name: data });
        // window.alert(response.data.message);
        return response.data;
    } catch (error) {
        console.error("Error during login:", error);
        return error.response?.data || { message: "An unknown error occurred." };
    }
};


export const reorderStepsApi = async (data) => {
    try {
        const url = `api/path/steps/reorder`;
        const response = await apiClient.post(url, { steps: data });
        return response.data;
    } catch (error) {
        console.error("Error during login:", error);
        return error.response?.data || { message: "An unknown error occurred." };
    }
};  