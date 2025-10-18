import React, { useCallback, useState } from 'react';
import { LocationList } from './TourLocations.jsx';

const INITIAL_LOCATION = { name: '', description: '' };

const TourForm = ({ onSubmit, isSubmitting }) => {
  const [tourTitle, setTourTitle] = useState('Golden Hour in Barcelona');
  const [agencyName, setAgencyName] = useState('Aurora Trails Co.');
  const [locations, setLocations] = useState([
    { name: 'Gothic Quarter', description: 'Narrow alleys with golden light' },
    { name: 'La Rambla', description: 'Lively boulevard with street art' },
    { name: 'Montjuïc Overlook', description: 'Sunset skyline panorama' },
  ]);
  const [firstImage, setFirstImage] = useState(null);
  const [lastImage, setLastImage] = useState(null);
  const [error, setError] = useState('');

  const handleAddLocation = () => setLocations([...locations, { ...INITIAL_LOCATION }]);

  const handleLocationChange = useCallback(
    (index, key, value) => {
      setLocations((prev) =>
        prev.map((loc, i) => (i === index ? { ...loc, [key]: value } : loc)),
      );
    },
    [],
  );

  const handleRemoveLocation = (index) => {
    setLocations((prev) => prev.filter((_, i) => i !== index));
  };

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!firstImage || !lastImage) {
      setError('Please upload both the first and last location images.');
      return;
    }

    try {
      const [firstImageBase64, lastImageBase64] = await Promise.all([
        toBase64(firstImage),
        toBase64(lastImage),
      ]);

      onSubmit({
        tour_title: tourTitle,
        agency_name: agencyName,
        locations,
        first_image_base64: firstImageBase64,
        last_image_base64: lastImageBase64,
      });
    } catch (conversionError) {
      setError('Unable to read one of the images. Please try again.');
      console.error(conversionError);
    }
  };

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <div className="panel__header">
        <h2>Create tour narrative</h2>
        <p>Describe the itinerary and upload the hero visuals that will anchor the video.</p>
      </div>

      <div className="field">
        <label htmlFor="tourTitle">Tour headline</label>
        <input
          id="tourTitle"
          value={tourTitle}
          onChange={(event) => setTourTitle(event.target.value)}
          placeholder="Mediterranean Sunset Stroll"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="agencyName">Agency name</label>
        <input
          id="agencyName"
          value={agencyName}
          onChange={(event) => setAgencyName(event.target.value)}
          placeholder="Skyline Journeys"
        />
      </div>

      <LocationList
        locations={locations}
        onLocationChange={handleLocationChange}
        onRemove={handleRemoveLocation}
        onAdd={handleAddLocation}
      />

      <div className="upload-grid">
        <div className="field">
          <label className="upload-label" htmlFor="firstImage">
            Starting scene image
            <span>Used to anchor the opening frames</span>
          </label>
          <input
            id="firstImage"
            type="file"
            accept="image/*"
            onChange={(event) => setFirstImage(event.target.files[0])}
            required
          />
        </div>
        <div className="field">
          <label className="upload-label" htmlFor="lastImage">
            Final scene image
            <span>Used to anchor the closing frames</span>
          </label>
          <input
            id="lastImage"
            type="file"
            accept="image/*"
            onChange={(event) => setLastImage(event.target.files[0])}
            required
          />
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="primary" disabled={isSubmitting}>
        {isSubmitting ? 'Generating with Minimax…' : 'Generate walkthrough video'}
      </button>
    </form>
  );
};

export default TourForm;
