const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors')
const connectdb = require('./connect');
const User = require('./models/user');
const Review = require('./models/reviews')
const {createUser,validateUser,saveMessage} = require('./controllers/user') ;
const saveReviews = require('./controllers/reviews')
const {adminRoute} = require('./routes/adminRoute')
const app=express();
app.use(express.json())
app.use(express.urlencoded({extended:true}));
app.use(cors())
const PORT = 8090;
dotenv.config()
connectdb(process.env.MONGODB_URL)
    .then(()=>{
        console.log("Mongodb connected")
    })
    .catch((err)=>{
        console.log("Mongodb connection error: ",err)
    })

app.get('/signup',cors(),(req,res)=>{

})
app.get('/contact',cors(),(req,res)=>{

})
app.post('/contact',saveReviews);
app.post('/signup', createUser);

app.get('/login',cors(),(req,res)=>{

})
app.post('/login', validateUser);

app.get('/user/save',cors(),(req,res)=>{

})
app.get('/user/reviews',cors(), async (req, res) => {
    
    try {
        const reviews = await Review.find({});
        console.log(reviews)
        
        res.json({ reviews: reviews });
    } catch (error) {
        console.error('Error fetching reviews:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});
app.get('/user/saved-messages/:id',cors(), async (req, res) => {
    const {id} = req.params;
    try {
        const user = await User.findOne({email:id});
        console.log(user)
        console.log(user.savedMessages)
        res.json({ savedMessages: user.savedMessages });
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});
app.get('/admin/users/:email',cors(), async (req, res) => {
    const {email }= req.params;
    try{
        const us = await User.find({email:email})
        console.log(us)
        try {
        
            const u = await User.find({});
            console.log(u);
            res.json({users:u})
        } catch (error) {
            console.error('Error fetching User data:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }catch(err){
        console.log(err)
    }
});
// app.use('/admin',cors(),adminRoute)

app.delete('/user/saved-messages/:email/:messageId', cors(), async (req, res) => {
    const email = req.params.email; // User email
    const messageId = req.params.messageId; // Message ID
    console.log(email)
    console.log(messageId)
    try {
        // Find the user by email
        const user = await User.findOne({ email: email });
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        console.log(user)
        // Find the index of the message to delete
        const messageIndex = user.savedMessages.findIndex(msg => msg._id.toString() === messageId);

        if (messageIndex === -1) {
            return res.status(404).json({ message: 'Message not found' });
        }
        console.log(messageIndex)
        // Remove the message from the savedMessages array
        user.savedMessages.splice(messageIndex, 1);

        // Save the updated user document
        await user.save();
        
        res.status(204).send(); // No content to send back
    } catch (error) {
        console.error('Error deleting message:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});


// app.delete('/user/saved-messages/:p1/:p2',cors(), async (req, res) => {
//     const email  = req.params.p1;
//     const messageId = req.params.p2;
//     try {
//         const user = await User.findOne(email);
//         if (!user) {
//             return res.status(404).json({ message: 'User not found' });
//         }
//         const messageIndex = user.savedMessages.findIndex(msg => msg._id.toString() === messageId);

//         if (messageIndex === -1) {
//             return res.status(404).json({ message: 'Message not found' });
//         }
//         user.savedMessages.splice(messageIndex, 1);

//         await user.save();
//         res.status(204).send(); // No content to send back
//     } catch (error) {
//         console.error('Error deleting message:', error);
//         res.status(500).json({ message: 'Internal Server Error' });
//     }
// });
app.post('/user/save', saveMessage);
app.listen(process.env.PORT,()=>{
    console.log(`Server is running at port ${PORT}`);
})