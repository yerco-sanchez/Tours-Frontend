import React from "react";
import type { ReviewDto } from "../../Types/Services";

interface ReviewsListProps {
  reviews: ReviewDto[];
}

const renderStars = (rating: number) => {
  return Array.from({ length: 5 }).map((_, i) => (
    <span
      key={i}
      className={`text-xl ${i < rating ? "text-yellow-400" : "text-gray-400"}`}
    >
      ★
    </span>
  ));
};

const ReviewsList: React.FC<ReviewsListProps> = ({ reviews }) => {
  return (
    <div>
      <h3 className="text-xl font-semibold mb-2">Reseñas</h3>
      {reviews.length > 0 ? (
        <ul className="space-y-3">
          {reviews.map((review) => (
            <li key={review.personId} className="bg-gray-700 p-4 rounded-md">
              <div className="flex items-center mb-1">
                <div className="text-lg flex mr-2">{renderStars(review.rating)}</div>
                <span className="font-semibold text-white">{review.personFullName}</span>
              </div>
              <p className="text-gray-300 text-sm">{review.comment}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-400">Aún no hay reseñas.</p>
      )}
    </div>
  );
};

export default ReviewsList;
