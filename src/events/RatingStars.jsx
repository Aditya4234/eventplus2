import { Star, StarHalf } from "lucide-react";

export default function RatingStars({ rating, reviews }) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    return (
        <div className="flex items-center gap-2">
            <div className="flex items-center text-yellow-400">
                {[...Array(fullStars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                ))}
                {hasHalfStar && <StarHalf className="w-4 h-4 fill-current" />}
                {[...Array(5 - fullStars - (hasHalfStar ? 1 : 0))].map((_, i) => (
                    <Star key={i + fullStars} className="w-4 h-4 text-gray-300" />
                ))}
            </div>
            {reviews && (
                <span className="text-sm text-gray-500 font-medium">({reviews} reviews)</span>
            )}
        </div>
    );
}
