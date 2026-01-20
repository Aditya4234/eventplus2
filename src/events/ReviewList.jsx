import { User } from "lucide-react";
import RatingStars from "./RatingStars";

export default function ReviewList() {
    const mockReviews = [
        {
            id: 1,
            name: "Alex Johnson",
            avatar: "AJ",
            rating: 5,
            date: "2 days ago",
            comment: "Absolutely incredible experience! The organization was flawless and the content was mind-blowing. Can't wait for the next one."
        },
        {
            id: 2,
            name: "Sarah Miller",
            avatar: "SM",
            rating: 4.5,
            date: "1 week ago",
            comment: "Very well organized. The speakers were top-notch. Only wish there was a bit more time for networking between sessions."
        },
        {
            id: 3,
            name: "David Chen",
            avatar: "DC",
            rating: 4.8,
            date: "2 weeks ago",
            comment: "A must-attend event for anyone in the industry. The VIP experience was definitely worth the extra cost."
        }
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Attendee Reviews</h2>
                <button className="text-indigo-600 font-bold hover:underline">Write a Review</button>
            </div>

            <div className="grid gap-6">
                {mockReviews.map((review) => (
                    <div key={review.id} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                                    {review.avatar}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                                    <p className="text-xs text-gray-500 font-medium">{review.date}</p>
                                </div>
                            </div>
                            <RatingStars rating={review.rating} />
                        </div>
                        <p className="text-gray-600 leading-relaxed text-sm">&quot;{review.comment}&quot;</p>
                    </div>
                ))}
            </div>

            <button className="w-full py-4 text-indigo-600 font-bold hover:bg-indigo-50 rounded-2xl transition-colors border-2 border-dashed border-indigo-100">
                Load More Reviews
            </button>
        </div>
    );
}
