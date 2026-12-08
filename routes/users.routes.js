const router = require('express').Router();
const User = require('../models/User')
const requireAdmin = require('../middleware/requireAdmin')

router.post('/', requireAdmin, async (req, res) => {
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

router.get('/', requireAdmin,async (req, res) => {

    try {

        const findUsers = await User.find()

        res.status(200).json(findUsers)

        console.log(findUsers)

    } catch (error) {
        console.log('message: ' + error)
    }

})

router.get('/:id',requireAdmin,async(req,res)=>{

    try {

        const oneUser= await User.findById(req.params.id)
        res.status(200).json(oneUser)

        console.log(oneUser)
        
    } catch (error) {

        console.log('message: '+error)
        
    }


})


module.exports = router;