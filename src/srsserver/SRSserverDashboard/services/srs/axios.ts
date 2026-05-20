import axios from "axios";

export const createSrsAxiosInstance = (
  baseURL: string
) => {
  return axios.create({
    baseURL,

    timeout: 5000,

    headers: {
      "Content-Type":
        "application/json",
    },
  });
};