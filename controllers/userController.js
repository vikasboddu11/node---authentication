const userModel = require('../model/userModel')
const bcrypt = require('bcrypt')

const registerUser = async(req, res) => {
    try {
        const { userName, email, password } = req.body
        const existingUser = await userModel.findOne({ $or: [{ email }, { userName }] })
        if (existingUser) {
            return res.redirect('/login')
        }

        const hashedPassword = await bcrypt.hash(password, 12)
        const newUser = new userModel({
            userName,
            email,
            password: hashedPassword
        })
        await newUser.save()
        res.status(201).redirect('/login')
    } catch (error) {
        console.log(error)
        res.status(400).send("Failed to add user")
    }
}

const loginUser = async(req, res) => {
    try {
        const { userName, password } = req.body
        const user = await userModel.findOne({ userName })
        if (!user) {
            return res.status(401).send("Invalid user name")
        }
        const passwordMatch = await bcrypt.compare(password, user.password)
        if (!passwordMatch) {
            return res.status(401).send('Invalid Password')
        }
        req.session.user = {
            id: user._id.toString(),
            userName: user.userName,
            email: user.email
        }

        res.redirect('/')
    } catch (error) {
        console.log(error)
    }
}

const logoutUser = async(req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log(err)
            return
        }
        res.redirect('/login')
    })
}

module.exports = { registerUser, loginUser, logoutUser }