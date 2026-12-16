const router = require('express').Router();
const User = require('../models/User')
const requireAdmin = require('../middleware/requireAdmin')
const upload = require('../middleware/upload')
const bcrypt = require('bcrypt');
const sendStaffEmail= require('../utils/sendStaffEmail')

router.post('/', requireAdmin, upload.single('avatar'), async (req, res) => {
    try {
        const { username, email, firstName, lastName, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 12);

        const createStaff = await User.create({
            username,
            email,
            firstName,
            lastName,
            hashedPassword,
            avatar: {
                data: req.file?.buffer,
                contentType: req.file?.mimetype
            }
        });

        let emailSent = false;

        try {
            await sendStaffEmail(email, username, password, firstName);
            emailSent = true;
        } catch (error) {
            console.log('Email error:', error.message);
        }

        res.status(201).json({
            message: 'Staff created successfully',
            emailSent
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

router.get('/', requireAdmin, async (req, res) => {

    try {

        const findUsers = await User.find()

        res.status(200).json(findUsers)

    } catch (error) {
        console.log('message: ' + error)
    }

})

router.get('/:id', requireAdmin, async (req, res) => {

    try {

        const oneUser = await User.findById(req.params.id)
        res.status(200).json(oneUser)

    } catch (error) {

        console.log('message: ' + error)

    }


})

router.put('/:id',requireAdmin ,async (req, res) => {

    try {

        const updateUser = await User.findByIdAndUpdate(req.params.id, req.body,{runValidators:true})
        res.status(200).json(updateUser)
    } catch (error) {
        console.log('message:' + error)
    }

})

router.delete('/:id', requireAdmin,async (req, res) => {

    try {

        const deleteUser= await User.findByIdAndDelete(req.params.id)
        res.status(200).json(deleteUser)

    } catch (error) {
        console.log('message: ' + error)
    }

})

module.exports = router;