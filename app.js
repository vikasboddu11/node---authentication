const express = require('express')
const path = require('path')
const ejs = require('ejs')
const dotEnv = require('dotenv').config()
const session = require('express-session')
const connectDB = require('./config/user')
const mongoStore = require('connect-mongodb-session')(session)
const usesrRouter = require('./routers/userRouter')
const { isAuth } = require('./middleware/authMiddleWare')

connectDB()

const store = new mongoStore({
    uri: process.env.MONGO_URI,
    collection: 'sessions'
})

const app = express()
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(session({
    secret: process.env.SECRET_SESSION,
    resave: false,
    saveUninitialized: false,
    store: store

}))

app.get('/', isAuth, (req, res) => {
    const user = req.session.user
    res.render('welcome', { user })
})

app.get('/login', (req, res) => {
    res.render('login')
})

app.get('/register', (req, res) => {
    res.render('register')
})

app.use(express.urlencoded({ extended: true }))
app.use(usesrRouter)

app.listen(3000, () => {
    console.log("server running on http://localhost:3000")
})