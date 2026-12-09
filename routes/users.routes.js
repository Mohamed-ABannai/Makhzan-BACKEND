const router = require('express').Router();
const User = require('../models/User')
const requireAdmin = require('../middleware/requireAdmin')
const upload = require('../middleware/upload')

router.post('/', requireAdmin,upload.single('avatar') ,async (req, res) => {
    try {
        const { username, email, firstName, lastName, hashedPassword } = req.body
        const createStaff = await User.create({
            username, email, firstName, lastName, hashedPassword,avatar: req.file?.buffer
        })

        res.status(201).json(createStaff)
        console.log(createStaff)

    }
    catch (err) {
        console.log('message:' + err)
    }

})

router.get('/', requireAdmin, async (req, res) => {

    try {

        const findUsers = await User.find()

        res.status(200).json(findUsers)

        console.log(findUsers)

    } catch (error) {
        console.log('message: ' + error)
    }

})

router.get('/:id', requireAdmin, async (req, res) => {

    try {

        const oneUser = await User.findById(req.params.id)
        res.status(200).json(oneUser)

        console.log(oneUser)

    } catch (error) {

        console.log('message: ' + error)

    }


})

router.put('/:id',requireAdmin ,async (req, res) => {

    try {

        const updateUser = await User.findByIdAndUpdate(req.params.id, req.body,{runValidators:true})
        res.status(200).json(updateUser)
        console.log(updateUser)
    } catch (error) {
        console.log('message:' + error)
    }

})

router.delete('/:id', requireAdmin,async (req, res) => {

    try {

        const deleteUser= await User.findByIdAndDelete(req.params.id)
        res.status(200).json(deleteUser)
        console.log(deleteUser)

    } catch (error) {
        console.log('message: ' + error)
    }

})

module.exports = router;