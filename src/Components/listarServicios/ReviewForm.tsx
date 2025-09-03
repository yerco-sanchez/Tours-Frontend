import React, { useState } from "react";

interface ReviewFormProps {
  onSubmit: (rating: number, comment: string) => Promise<void>;
  loading: boolean;
  error: string;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ onSubmit, loading, error }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(rating, comment);
    setRating(0);
    setComment("");
  };

  const renderStars = (ratingValue: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <span
        key={i}
        className={`cursor-pointer text-2xl ${
          i < ratingValue ? "text-yellow-400" : "text-gray-400"
        }`}
        onClick={() => setRating(i + 1)}
      >
        ★
      </span>
    ));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-xl font-semibold mb-2">Escribe tu reseña</h3>
      <div>
        <label className="block text-gray-700">Calificación:</label>
        <div className="flex items-center space-x-1 mt-1">
          {renderStars(rating)}
        </div>
      </div>
      <div>
        <label className="block text-gray-700">Comentario:</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          className="w-full p-2 mt-1 rounded-md bg-white text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
        />
      </div>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className={`w-full py-2 px-4 rounded-md font-bold transition-colors duration-300 ${
          loading ? "bg-gray-500 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-700 text-white"
        }`}
      >
        {loading ? "Enviando..." : "Enviar Reseña"}
      </button>
    </form>
  );
};

export default ReviewForm;
