const express = require('express');

const router = express.Router();

router.get('/users/:email', async (req, res) => {
    const { email } = req.params;
    try {
        const us = await User.find({ email: email })
        console.log(us)
        try {

            const u = await User.find({});
            console.log(u);
            res.json({ users: u })
        } catch (error) {
            console.error('Error fetching User data:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        }
    } catch (err) {
        console.log(err)
    }
})

module.exports={
    router
}