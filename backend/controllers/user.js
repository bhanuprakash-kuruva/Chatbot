const User = require('../models/user');

async function createUser (req, res) {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const data = {
        firstName,
        lastName,
        email,
        password
    };

    try {
        const newUser = await User.create(data); 
        res.status(201).json({ message: 'User created successfully', user: newUser });
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error: error.message });
    }
}

async function validateUser(req,res){
    const {email,password} = req.body;
    const user = await User.findOne({email:email,password:password});
    try{
        if(user){
            res.status(201).json({message:'User found'})
        }
    }catch(err){
        res.status(500).json({ message: 'No user found'});
    }
}
async function saveMessage(req,res){
    const { email, messages } = req.body;
    console.log(messages)
    try {
        
        let user = await User.findOne({ email });

        if (!user) {
            
            
            res.status(500).json({ message: 'Please create an account' });
        }

        
        if (messages) { 
            user.savedMessages.push({ content: messages }); 
        }

        
        await user.save();

        res.status(200).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }

}
module.exports = {
    createUser,
    validateUser,
    saveMessage
};