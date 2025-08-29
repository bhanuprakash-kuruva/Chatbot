const Review = require('../models/reviews');

async function saveReviews (req, res) {
    const { email, review ,rating} = req.body;

    // Simple validation
    if ( !email || !review) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    console.log(email);
    console.log(review);
    const data = {
        
        email,
        review,
        rating
    };
    console.log(data)
    try {
        const newReview = await Review.create(data)
        console.log(newReview)
         // Use create instead of insertMany for a single document
        res.status(201).json({ message: 'Review saved successfully', review: newReview });
    } catch (error) {
        res.status(500).json({ message: 'Error in saving the review', error: error.message });
    }
}


module.exports = saveReviews;