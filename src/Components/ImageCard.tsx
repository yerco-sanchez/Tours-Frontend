import React, { useEffect, useState } from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";

interface ImageItem {
  url: string;
  description: string;
}

interface ImageCardSlideshowProps {
  images: ImageItem[];
  interval?: number;
  width?: string;
  height?: string;
}

const ImageCardSlideshow: React.FC<ImageCardSlideshowProps> = ({
  images,
  interval = 3000,
  width = "w-full",
  height = "h-64",
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showGallery, setShowGallery] = useState(false);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
        setFade(true);
      }, 300);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  const galleryItems = images.map((img) => ({
    original: img.url,
    thumbnail: img.url,
    description: img.description,
  }));

  return (
    <div className={`rounded-2xl overflow-hidden shadow-lg bg-white ${width}`}>
      <div className={`relative ${height}`}>
        <img
          src={images[currentIndex].url}
          alt={images[currentIndex].description}
          className={`w-full h-full object-cover cursor-pointer relative ${height} transition-opacity duration-500 ${
            fade ? "opacity-100" : "opacity-0"
          }`}
          // 👇 Detenemos propagación para que no abra el modal del ServiceCard
          onClick={(e) => {
            e.stopPropagation();
            setShowGallery(true);
          }}
        />
        <div className="absolute bottom-0 w-full bg-black/50 text-white p-3 max-h-28 overflow-y-auto transition-opacity duration-500">
          <p className="text-sm">{images[currentIndex].description}</p>
        </div>
      </div>

      {showGallery && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          // 👇 Si haces click fuera de la galería, también cierra
          onClick={() => setShowGallery(false)}
        >
          <div
            className="w-full max-w-4xl"
            // 👇 Evita que al clickear dentro de la galería se cierre
            onClick={(e) => e.stopPropagation()}
          >
            <ImageGallery
              items={galleryItems}
              startIndex={currentIndex}
              showPlayButton={false}
              showThumbnails={false}
              showBullets={true}
              showFullscreenButton={false}
              showIndex={true}
            />
          </div>
          <button
            className="absolute top-4 right-4 text-white text-2xl"
            onClick={(e) => {
              e.stopPropagation();
              setShowGallery(false);
            }}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageCardSlideshow;
