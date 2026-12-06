'use client';
import { useState } from 'react';

export default function PhotoCarousel({ photos, label }) {
  const [index, setIndex] = useState(0);
  if (!photos.length) return null;
  const go = (next) => setIndex((next + photos.length) % photos.length);
  const photo = photos[index];
  return (
    <div
      className="photo-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') go(index - 1);
        if (event.key === 'ArrowRight') go(index + 1);
      }}
    >
      <div
        className="photo-slide"
        role="group"
        aria-roledescription="slide"
        aria-label={`Photo ${index + 1} of ${photos.length}`}
        aria-live="polite"
      >
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      </div>
      {photos.length > 1 && (
        <>
          <button
            type="button"
            className="photo-arrow photo-prev"
            aria-label="Previous photo"
            onClick={() => go(index - 1)}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            className="photo-arrow photo-next"
            aria-label="Next photo"
            onClick={() => go(index + 1)}
          >
            <span aria-hidden="true">›</span>
          </button>
          <div className="photo-dots" role="group" aria-label="Choose a photo">
            {photos.map((p, i) => (
              <button
                type="button"
                key={p.src}
                aria-label={`Show photo ${i + 1} of ${photos.length}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
