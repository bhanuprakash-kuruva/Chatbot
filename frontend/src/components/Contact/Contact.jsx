
// import React, { useEffect, useState } from 'react';

// export default function Contact() {
//     const [email, setEmail] = useState('');
//     const [review, setReview] = useState('');
//     const [reviews, setReviews] = useState([]);
//     const [successMessage, setSuccessMessage] = useState('');
//     const [errorMessage, setErrorMessage] = useState('');
//     const [rating, setRating] = useState(0);
//     const [loading, setLoading] = useState(true);

//     const fetchReviews = async () => {
//         try {
//             const response = await fetch(`http://localhost:8090/user/reviews`);
//             if (!response.ok) {
//                 throw new Error('Failed to fetch reviews');
//             }
//             const data = await response.json();
//             console.log("Fetched reviews:", data);
//             setReviews(data.reviews);
//         } catch (err) {
//             setErrorMessage(err.message);
//             console.error("Error fetching reviews:", err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchReviews();
//     }, []);

//     const submitHandler = async (e) => {
//         e.preventDefault();

//         if (!email || !review || rating === 0) {
//             alert("Please fill in all fields.");
//             return;
//         }

//         try {
//             const response = await fetch('http://localhost:8090/contact', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ email, review, rating }),
//             });
//             const data = await response.json();
//             if (!response.ok) {
//                 throw new Error(data.message || 'Something went wrong');
//             }

//             await fetchReviews();

//             setSuccessMessage('Your review has been submitted successfully!');
//             setEmail('');
//             setReview('');
//             setRating(0);
//             setErrorMessage('');
//         } catch (error) {
//             console.error('Error:', error);
//             setErrorMessage('There was an error submitting your review. Please try again.');
//             setSuccessMessage('');
//         }
//     };

//     return (
//         <div className="flex flex-col md:flex-row min-h-screen bg-white">
//             {/* Left Half: Review Form and Contact Information */}
//             <div className="w-full md:w-2/3 p-6 flex flex-col justify-center">
//                 <h1 className="text-3xl sm:text-4xl text-gray-800 font-extrabold tracking-tight text-center">
//                     Get in Touch
//                 </h1>
//                 <p className="text-lg sm:text-xl font-medium text-gray-600 mt-2 text-center">
//                     We value your feedback. Please leave a review!
//                 </p>

//                 {successMessage && <p className="text-green-500 text-center mt-4">{successMessage}</p>}
//                 {errorMessage && <p className="text-red-500 text-center mt-4">{errorMessage}</p>}

//                 <form onSubmit={submitHandler} className="mt-6 flex ml-72 flex-col">
//                     <h3 className="font-semibold">Leave a Review:</h3>
//                     <label className='text-orange-400'>
//                         Enter your email:
//                     </label>
//                     <input
//                         type="text"
//                         placeholder="Your Email"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         className="mt-2 py-3 px-3 text-gray-900 rounded-lg border border-gray-400 focus:border-orange-500"
//                     />
//                     <label className='text-orange-400'>
//                         Give your review here:
//                     </label>
//                     <textarea
//                         placeholder="Your Review"
//                         value={review}
//                         onChange={(e) => setReview(e.target.value)}
//                         className="mt-2 py-3 px-3 text-gray-900 rounded-lg border border-gray-400 focus:border-orange-500"
//                         rows="3"
//                     />
//                     <label className='text-orange-400'>
//                         Give your valuable rating here:
//                     </label>
//                     <input
//                         type="number"
//                         min="0"
//                         max="10"
//                         placeholder="Your Rating (0-10)"
//                         value={rating}
//                         onChange={(e) => setRating(Number(e.target.value))}
//                         className="mt-2 py-3 px-3 text-gray-900 rounded-lg border border-gray-400 focus:border-orange-500"
//                     />
//                     <button
//                         type="submit"
//                         className="mt-3 bg-orange-700 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition ease-in-out duration-300"
//                     >
//                         Submit Review
//                     </button>
//                 </form>

//                 {/* Admin Contact Information */}
//                 <div className="mt-6 text-center">
//                     <h3 className="font-semibold text-gray-500">Contact Us:</h3>
//                     <p className="text-gray-600">Email: <a href="mailto:bhanuprakashkuruva09@gmail.com" className="text-blue-500">bhanuprakashkuruva09@gmail.com</a></p>
//                     <p className="text-gray-600">Address: 2-44, Near bustand, Jalakanur Village, Kurnool City, Andhra Pradesh, 518-405</p>
//                 </div>
//             </div>

//             {/* Right Half: Customer Reviews */}
//             <div className="w-full md:w-1/3 bg-gray-100 p-6 md:ml-auto">
//                 <h2 className="text-2xl font-bold text-gray-800 text-center">Customer Reviews</h2>
//                 <div className="mt-4 max-h-screen overflow-y-auto"> {/* Set max height and overflow */}
//                     {loading ? (
//                         <p className="text-gray-600 text-center">Loading reviews...</p>
//                     ) : reviews.length > 0 ? (
//                         reviews.map((reviewItem) => (
//                             <div key={reviewItem.id} className="bg-white p-4 border rounded-lg shadow-md mb-4">
//                                 <h3 className="font-semibold text-orange-300">{reviewItem.email}</h3>
//                                 <p className="text-gray-700">{reviewItem.review}</p>
//                                 <p className="text-gray-500">Rating: {reviewItem.rating}</p>
//                             </div>
//                         ))
//                     ) : (
//                         <p className="text-gray-600 text-center">No reviews yet.</p>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }
import React, { useEffect, useState } from 'react';

export default function Contact() {
    const [email, setEmail] = useState('');
    const [review, setReview] = useState('');
    const [reviews, setReviews] = useState([]);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [rating, setRating] = useState(0);
    const [loading, setLoading] = useState(true);

    const fetchReviews = async () => {
        try {
            const response = await fetch(`http://localhost:8090/user/reviews`);
            if (!response.ok) {
                throw new Error('Failed to fetch reviews');
            }
            const data = await response.json();
            console.log("Fetched reviews:", data);
            setReviews(data.reviews);
        } catch (err) {
            setErrorMessage(err.message);
            console.error("Error fetching reviews:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    const submitHandler = async (e) => {
        e.preventDefault();

        // Email validation regex pattern
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email || !review || rating === 0) {
            alert("Please fill in all fields.");
            return;
        }

        if (!emailPattern.test(email)) {
            setErrorMessage('Please enter a valid email address.');
            setSuccessMessage('');
            return;
        }

        try {
            const response = await fetch('http://localhost:8090/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, review, rating }),
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || 'Something went wrong');
            }

            await fetchReviews();

            setSuccessMessage('Your review has been submitted successfully!');
            setEmail('');
            setReview('');
            setRating(0);
            setErrorMessage('');
        } catch (error) {
            console.error('Error:', error);
            setErrorMessage('There was an error submitting your review. Please try again.');
            setSuccessMessage('');
        }
    };

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-white">
            {/* Left Half: Review Form and Contact Information */}
            <div className="w-full md:w-2/3 p-6 flex flex-col justify-center">
                <h1 className="text-3xl sm:text-4xl text-gray-800 font-extrabold tracking-tight text-center">
                    Get in Touch
                </h1>
                <p className="text-lg sm:text-xl font-medium text-gray-600 mt-2 text-center">
                    We value your feedback. Please leave a review!
                </p>

                {successMessage && <p className="text-green-500 text-center mt-4">{successMessage}</p>}
                {errorMessage && <p className="text-red-500 text-center mt-4">{errorMessage}</p>}

                <form onSubmit={submitHandler} className="mt-6 flex ml-72 flex-col">
                    <h3 className="font-semibold">Leave a Review:</h3>
                    <label className='text-orange-400'>
                        Enter your email:
                    </label>
                    <input
                        type="text"
                        placeholder="Your Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-2 py-3 px-3 text-gray-900 rounded-lg border border-gray-400 focus:border-orange-500"
                    />
                    <label className='text-orange-400'>
                        Give your review here:
                    </label>
                    <textarea
                        placeholder="Your Review"
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        className="mt-2 py-3 px-3 text-gray-900 rounded-lg border border-gray-400 focus:border-orange-500"
                        rows="3"
                    />
                    <label className='text-orange-400'>
                        Give your valuable rating here:
                    </label>
                    <input
                        type="number"
                        min="0"
                        max="10"
                        placeholder="Your Rating (0-10)"
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                        className="mt-2 py-3 px-3 text-gray-900 rounded-lg border border-gray-400 focus:border-orange-500"
                    />
                    <button
                        type="submit"
                        className="mt-3 bg-orange-700 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition ease-in-out duration-300"
                    >
                        Submit Review
                    </button>
                </form>

                {/* Admin Contact Information */}
                <div className="mt-6 text-center">
                    <h3 className="font-semibold text-gray-500">Contact Us:</h3>
                    <p className="text-gray-600">Email: <a href="mailto:bhanuprakashkuruva09@gmail.com" className="text-blue-500">bhanuprakashkuruva09@gmail.com</a></p>
                    <p className="text-gray-600">Address: 2-44, Near bustand, Jalakanur Village, Kurnool City, Andhra Pradesh, 518-405</p>
                </div>
            </div>

            {/* Right Half: Customer Reviews */}
            <div className="w-full md:w-1/3 bg-gray-100 p-6 md:ml-auto">
                <h2 className="text-2xl font-bold text-gray-800 text-center">Customer Reviews</h2>
                <div className="mt-4 max-h-screen overflow-y-auto"> {/* Set max height and overflow */}
                    {loading ? (
                        <p className="text-gray-600 text-center">Loading reviews...</p>
                    ) : reviews.length > 0 ? (
                        reviews.map((reviewItem) => (
                            <div key={reviewItem.id} className="bg-white p-4 border rounded-lg shadow-md mb-4">
                                <h3 className="font-semibold text-orange-300">{reviewItem.email}</h3>
                                <p className="text-gray-700">{reviewItem.review}</p>
                                <p className="text-gray-500">Rating: {reviewItem.rating}</p>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-600 text-center">No reviews yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
