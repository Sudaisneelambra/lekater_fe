import apiClient from "./apiClient";

export const login = async (email, password) => {
    console.log(email);
    
  const response = await apiClient.post("/login", {
    email,
    password,
  });

  return response.data;
};

