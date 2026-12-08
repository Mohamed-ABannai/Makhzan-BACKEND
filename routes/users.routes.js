const router = require('express').Router();
const User = require('../models/User')
const requireAdmin= require('../middleware/requireAdmin') 

router.post('/', requireAdmin,async (req, res) => {
    try {
        const { username, email, firstName, lastName, hashedPassword } = req.body
        const createStaff = await User.create({
            username, email, firstName, lastName, hashedPassword
        })

        res.status(201).json(createStaff)
        console.log(createStaff)

    }
    catch (err) {
        console.log('message:' + err)
    }

})



module.exports = router;