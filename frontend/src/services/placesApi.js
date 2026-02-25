// services/placesApi.js
import { api } from "./api";

export const getGarageDetails = async (placeId) => {
  const res = await api.get(
    `/places/garage-details?placeId=${placeId}`
  );
  return res.data;
};
