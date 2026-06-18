import axios from "axios";

// Generic function for POST requests
export const postRequest = async (baseURL, endpoint, data,) => {
  try {
    // Directly return response.data
    const { data: responseData } = await axios.post(
      `${baseURL}${endpoint}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return responseData;
  } catch (error) {
    console.error(`Error in POST ${endpoint}:`, error.response || error.message);
    throw error; // Re-throw the error after processing
  }
};

// Generic function for GET requests
export const getRequest = async (baseURL, endpoint, token, params) => {
  try {
    // Directly return response.data
    const { data: responseData } = await axios.get(`${baseURL}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params,
    });
    return responseData;
  } catch (error) {
    console.error(`Error in GET ${endpoint}:`, error.response || error.message);
    throw error; // Re-throw the error after processing
  }
};

// Generic function for PUT requests
export const putRequest = async (baseURL, endpoint, token) => {
  try {
    // Directly return response.data
    const { data: responseData } = await axios.put(
      `${baseURL}${endpoint}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return responseData;
  } catch (error) {
    console.error(`Error in PUT ${endpoint}:`, error.response || error.message);
    throw error; // Re-throw the error after processing
  }
};
