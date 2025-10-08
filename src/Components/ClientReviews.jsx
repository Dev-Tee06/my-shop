import React from "react";
import { FaStar } from "react-icons/fa";

const reviewsData = [
  {
    id: 1,
    name: "Sarah L.",
    review:
      "I absolutely love shopping here! The website is so easy to navigate, and my order arrived earlier than expected. Great quality too!",
    rating: 5,
  },
  {
    id: 2,
    name: "James A.",
    review:
      "The checkout process was smooth, and I got real-time updates on my delivery. Definitely my new go-to online store.",
    rating: 5,
  },
  {
    id: 3,
    name: "Cynthia O.",
    review:
      "Excellent customer service! I had a question about sizing, and they responded quickly. The product fits perfectly.",
    rating: 5,
  },
  {
    id: 4,
    name: "Michael T.",
    review:
      "Trendy products at affordable prices. I’ve recommended this store to my friends, and they all love it.",
    rating: 4,
  },
  {
    id: 5,
    name: "Fatima K.",
    review:
      "Superb quality for the price. I’ve bought twice already, and both times the experience was amazing.",
    rating: 5,
  },
  {
    id: 6,
    name: "Tope",
    review:
      "Superb quality for the price. I’ve bought twice already, and both times the experience was amazing.",
    rating: 5,
  },
];

const ClientReviews = () => {
  return (
    <section id="client-reviews" className="bg-white py-12 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-orange-500 mb-8">
          What Our Clients Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviewsData.map((review) => (
            <div
              key={review.id}
              className="bg-orange-50 shadow-md rounded-2xl p-6 border border-orange-200 hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <FaStar key={i} className="text-orange-500" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-4">"{review.review}"</p>
              <h4 className="font-semibold text-orange-600">- {review.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientReviews;
