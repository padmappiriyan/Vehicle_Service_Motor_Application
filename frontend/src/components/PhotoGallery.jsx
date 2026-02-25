function PhotoGallery({ photos }) {
  if (!photos || photos.length === 0) return null;

  // Limit to first 3 images (or 2 if you want)
  const limitedPhotos = photos.slice(0, 3); // change 3 to 2 if needed

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Photos</h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {limitedPhotos.map((photo, index) => (
          <img
            key={index}
            src={`http://localhost:5000/api/places/photo?ref=${photo.photo_reference}`}
            alt="Garage"
            className="h-40 w-60 object-cover rounded-lg shadow"
          />
        ))}
      </div>
    </div>
  );
}

export default PhotoGallery;

