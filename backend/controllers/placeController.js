import axios from "axios";

export const getGrages = async (req, res) => {

  const { lat, lng } = req.query;

  try {
    const response = await axios.get(
      "https://maps.googleapis.com/maps/api/place/nearbysearch/json",
      {
        params: {
          location: `${lat},${lng}`,
          radius: 10000,
          keyword: "mechanic, garage",
          key: process.env.GOOGLE_MAPS_API_KEY,
        },
      }
    );
    res.json(response.data.results);

  }
  catch (error) {
    console.error("Error fetching garages:", error);
    res.status(500).json({ error: "Failed to fetch garages" });
  }
}

export const getDistance = async (req, res) => {
  const { originLat, originLng, destLat, destLng } = req.query;
  try {
    const response = await axios.get(
      "https://maps.googleapis.com/maps/api/distancematrix/json",
      {
        params: {
          origins: `${originLat},${originLng}`,
          destinations: `${destLat},${destLng}`,
          key: process.env.GOOGLE_MAPS_API_KEY,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to calculate distance" });
  }

}

export const getGarageDetails = async (req, res) => {
  const { placeId } = req.query;
  try {
    const response = await axios.get(
      "https://maps.googleapis.com/maps/api/place/details/json",
      {
        params: {
          place_id: placeId,
          fields:
            "name,opening_hours,photos,formatted_address,formatted_phone_number,reviews",
          key: process.env.GOOGLE_MAPS_API_KEY,
        },
      }
    );

    res.json(response.data.result);
  }
  catch (error) {
    console.error("Error fetching garage details:", error);
    res.status(500).json({ error: "Failed to fetch garage details" });
  }
}

export const getPhoto = async (req, res) => {
  const { ref } = req.query;
  if (!ref) return res.status(400).send("Photo reference is required");

  try {
    const response = await axios.get(
      "https://maps.googleapis.com/maps/api/place/photo",
      {
        params: {
          maxwidth: 400,        // width of the photo
          photoreference: ref,  // the photo_reference from Google
          key: process.env.GOOGLE_MAPS_API_KEY,
        },
        responseType: "stream", // important! stream the image to browser
      }
    );

    // Set correct content type
    res.setHeader("Content-Type", response.headers["content-type"]);
    // Pipe the image stream to frontend
    response.data.pipe(res);
  } catch (error) {
    console.error("Error fetching photo:", error.message);
    res.status(500).send("Failed to fetch photo");
  }
};