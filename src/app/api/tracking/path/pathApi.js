import apiClient from "../../apiClient";

export const storePathApi = async (data) => {
    try {
        const url = `/api/path`;
        const response = await apiClient.post(url, data);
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


export const deletePathApi = async (id) => {
    try {
        const url = `/api/path/${id}`;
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
