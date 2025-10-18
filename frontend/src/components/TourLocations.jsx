import React from 'react';
import { clsx } from 'clsx';

export const LocationList = ({ locations, onLocationChange, onRemove, onAdd }) => (
  <section className="panel__section">
    <div className="section-header">
      <div>
        <h3>Locations</h3>
        <p>Add the stops you want featured in the generated video.</p>
      </div>
      <button type="button" className="secondary" onClick={onAdd}>
        + Add location
      </button>
    </div>

    <div className="locations-grid">
      {locations.map((location, index) => (
        <article key={`location-${index}`} className="location-card">
          <div className="location-card__header">
            <span className="location-card__index">{index + 1}</span>
            <button
              type="button"
              className={clsx('ghost', { hidden: locations.length <= 1 })}
              onClick={() => onRemove(index)}
            >
              Remove
            </button>
          </div>
          <div className="field">
            <label htmlFor={`location-name-${index}`}>Name</label>
            <input
              id={`location-name-${index}`}
              value={location.name}
              onChange={(event) => onLocationChange(index, 'name', event.target.value)}
              placeholder="Eiffel Tower"
              required
            />
          </div>
          <div className="field">
            <label htmlFor={`location-description-${index}`}>Mood / Details</label>
            <textarea
              id={`location-description-${index}`}
              value={location.description}
              onChange={(event) => onLocationChange(index, 'description', event.target.value)}
              placeholder="Golden light, subtle crowd, romantic city walk"
              rows={3}
            />
          </div>
        </article>
      ))}
    </div>
  </section>
);
