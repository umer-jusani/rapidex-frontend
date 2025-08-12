import apiClient from "@/app/api/apiClient";

export const loginApiCall = async ({ email, password }) => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const response = await apiClient.post("/api/login", {
      email,
      password,
    });
    return response.data; 
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};


export const authUserApiCall = async () => {
  try {
    // await apiClient.get("/sanctum/csrf-cookie");
    const response = await apiClient.get("/api/auth-user");
    return response.data; 
  } catch (error) {
    console.error("Error during login:", error);
    return error.response?.data || { message: "An unknown error occurred." };
  }
};



