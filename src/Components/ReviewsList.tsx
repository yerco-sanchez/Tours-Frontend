// src/components/ReviewsList.tsx
import React from "react";
import type { ReviewDto } from "../Types/Services";

interface ReviewsListProps {
  reviews: ReviewDto[];
}

const ReviewsList: React.FC<ReviewsListProps> = ({ reviews }) => {
  if (!reviews || reviews.length === 0) {
    return (
      <p className="text-gray-500 italic text-sm">
        No hay reseñas aún. ¡Sé el primero en dejar una!
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div
          key={review.id}
          className="p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm"
        >
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-sm font-bold">
              {review.user?.name?.[0] || "U"}
            </div>
            <div className="ml-3">
              <p className="font-semibold text-gray-700">
                {review.user?.name || "Usuario"}
              </p>
            </div>
          </div>
          <p className="text-gray-600 text-sm">{review.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default ReviewsList;
