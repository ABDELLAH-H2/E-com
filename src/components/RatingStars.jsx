import { useState } from 'react';
import './RatingStars.css';

function RatingStars({ rating, onRate, interactive = false }) {
    const [hoverRating, setHoverRating] = useState(0);

    const handleMouseEnter = (star) => {
        if (interactive) setHoverRating(star);
    };

    const handleMouseLeave = () => {
        if (interactive) setHoverRating(0);
    };

    const handleClick = (star) => {
        if (interactive && onRate) {
            onRate(star);
        }
    };

    return (
        <div className="rating-stars-container">
            {[1, 2, 3, 4, 5].map((star) => {
                // Determine fill percentage
                // For interactive: full fill if star <= hover or current rating
                // For read-only: percentage fill based on rating

                let fill = 0;
                if (interactive) {
                    if (hoverRating >= star) fill = 100;
                    else if (!hoverRating && rating >= star) fill = 100;
                } else {
                    if (rating >= star) fill = 100;
                    else if (rating > star - 1) fill = (rating - (star - 1)) * 100;
                }

                return (
                    <div
                        key={star}
                        className={`star-wrapper ${interactive ? 'interactive' : ''}`}
                        onMouseEnter={() => handleMouseEnter(star)}
                        onMouseLeave={handleMouseLeave}
                        onClick={() => handleClick(star)}
                    >
                        {/* Empty Star Background */}
                        <svg viewBox="0 0 24 24" className="star-svg empty">
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>

                        {/* Filled Star Foreground (Clipped) */}
                        <div className="star-fill" style={{ width: `${fill}%` }}>
                            <svg viewBox="0 0 24 24" className="star-svg filled">
                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                            </svg>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default RatingStars;
