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
    <section
      id="client-reviews"
      className="py-24 bg-gradient-to-b from-orange-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Loved by Our Customers
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Trusted by hundreds of happy shoppers across the country.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviewsData.map((review) => (
            <div
              key={review.id}
              className="relative bg-white/80 backdrop-blur
              border border-orange-100 rounded-3xl p-6 shadow-lg
              hover:shadow-2xl hover:-translate-y-1 transition duration-300"
            >
              {/* Rating Badge */}
              <div className="absolute top-4 right-4 bg-orange-100 text-orange-600 text-sm font-bold px-3 py-1 rounded-full">
                {review.rating}.0 ★
              </div>

              {/* Avatar */}
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{review.name}</h4>
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 text-sm" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-gray-600 italic leading-relaxed">
                “{review.review}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientReviews;
