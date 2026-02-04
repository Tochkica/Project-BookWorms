import React from "react"
import "../styles/Review.css"

function Review({ review, onDelete }) {
    const formattedDate = new Date(review.created_at).toLocaleDateString("en-UK")

    return <div className="review-container">
        <p className="review-title">{review.title}</p>
        <p className="review-content">{review.content}</p>
        <p className="review-rating">Rating: {review.rating}/5</p>
        <p className="review-date">{formattedDate}</p>
        <button className="delete-button" onClick={() => onDelete(review.id)}>
            Delete
        </button>
    </div>
}

export default Review
