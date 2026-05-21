require('dotenv').config()

const express = require('express')
const cors = require('cors')

const prisma = require('./prisma')

const app = express()
app.use(
  cors({
    // origin: process.env.CORS_ORIGIN,
        origin: function (origin, callback) {
      // allow all origins
      callback(null, true);
    },
    credentials: true,
  }),
);
// Middleware
// app.use(cors())
app.use(express.json({ limit: "16kb" }));
app.use(
  express.urlencoded({
    extended: true,
    limit: "16kb",
  }),
);

const port = process.env.PORT || 3000

// ======================================
// CREATE USER
// ======================================

app.post('/users', async (req, res) => {
    try {

        const user = await prisma.user.create({
            data: req.body
        })

        res.status(201).json(user)

    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
})


// ======================================
// GET ALL USERS
// ======================================

app.get('/users', async (req, res) => {
    try {

        const users = await prisma.user.findMany()

        res.json(users)

    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
})


// ======================================
// UPDATE USER
// ======================================

app.put('/users/:id', async (req, res) => {

    try {

        const id = Number(req.params.id)

        const updatedUser = await prisma.user.update({
            where: {
                id
            },
            data: req.body
        })

        res.json(updatedUser)

    } catch (error) {

        res.status(500).json({
            error: error.message
        })
    }
})


// ======================================
// DELETE USER
// ======================================

app.delete('/users/:id', async (req, res) => {

    try {

        const id = Number(req.params.id)

        await prisma.user.delete({
            where: {
                id
            }
        })

        res.json({
            message: 'User deleted successfully'
        })

    } catch (error) {

        res.status(500).json({
            error: error.message
        })
    }
})


// ======================================

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})