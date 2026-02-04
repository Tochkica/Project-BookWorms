import {useState, useEffect} from "react"
import { Link } from "react-router-dom"
import api from "../api"
import Review from "../components/Review"
import "../styles/MyComments.css"

function MyComments() {
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        getReviews();
    }, [])
    const getReviews = () => {
        api
            .get("api/reviews/")
            .then((res) => res.data)
            .then((data) => {setReviews(data); console.log(data);})
            .catch((err) => alert(err));
    };

    const deleteReview = (id) => {
        api.delete(`api/reviews/delete/${id}/`)
            .then((res) => {
                if (res.status === 204) alert("Review was deleted");
                else alert("Failed to delete review.");
                getReviews();
            }).catch((error) => alert(error))

    };

    return <div className="my-reviews-page">
        <Link to="/" className="my-reviews-back">&larr; Back</Link>
        <h2 className="my-reviews-title">My Reviews</h2>
        {reviews.length > 0 ? (
            reviews.map((review) => <Review review={review} onDelete={deleteReview} key={review.id}/>)
        ) : (
            <p className="my-reviews-empty">You haven't written any reviews yet.</p>
        )}
    </div>
}

export default MyComments
