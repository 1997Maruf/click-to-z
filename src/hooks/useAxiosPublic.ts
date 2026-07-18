import axios from "axios";

const axiosPublic = axios.create({
  baseURL: window.location.origin
});

export const useAxiosPublic = () => {
  return axiosPublic;
};

export default useAxiosPublic;
