const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()

const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        minlength: [5, "Title must be a more than 5 charecters"]
    },
    content: {
        type: String,
        required: [true, 'Content must be required'],
        trim: true,
        maxlength: [600, 'Content size is full']
    },

    category: {
        required: [true, 'Category is required'],
        trim: true,
        type: String,

    },
    author: {
        type: String,
        required: [true, 'Author Name is required'],
        trim: true
    }

}, {
    timestamps: true
})

let Blog = mongoose.model("Blog", blogSchema)

app.post('/api/blogs', async (req, res) => {
    try {
        let newBlog = req.body
        let blog = await Blog.create(newBlog)
        res.status(201).json({
            message: 'Blog Created Successfilly !!!',
            data: blog
        })
    } catch (err) {
        if (err.name === 'ValidationError') {
            res.status(400).json({
                message: 'Please provide valid data',
                error: Object.values(err.error).map(e => e.message)
            })
        }
        else {
            res.status(500).json({
                message: 'Server Issue'
            })
        }

    }
})

app.get('/api/blogs', async (req, res) => {
    try {
        let blogs = await Blog.find()

        if (!blogs) {
           return res.status(404).json({
                message: 'No Data Available',
                data: []
            })
        }


            res.status(200).json({
                message: 'Data Fetched successfully !!!',
                data: blogs
            })
    } catch (err) {
        res.status(500).json({
            message: 'Server Issue'
        })
    }
})


app.get('/api/blogs/:id', async (req, res) => {
    try {           `1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              `
        let { id } = req.params
        let blog = await Blog.findById(id)

        if (!blog) {
            res.status(404).json({
                message: `Blog not found with id ${id}`,
            })
        }

        res.status(200).json({
            message: 'Blog fetched successfully !!!',
            data: blog
        })
    } catch (err) {
        if (err.name === 'CastError') {
            res.status(404).json({
                message: 'Please Provide Valid ID'
            })
        }
        else {
            res.status(500).json({
                message: 'Server Issue'
            })
        }
    }
})

app.patch('/api/blogs/:id', async (req, res) => {
    try {
        let { id } = req.params
        let updatedBlog = req.body
        let blog = await Blog.findByIdAndUpdate(id, updatedBlog, {
            new: true,
            runValidators: true,
            strict: true
        })
        if (!blog) {
            res.status(404).json({
                message: `Blog Not found with id ${id}`
            })
        }
        res.status(200).json({
            message: `Blog Updated successfully !!!`,
            data: blog
        })
    } catch (err) {
        if (err.name === 'CastError') {
            res.status(404).json({
                message: `Please Provide Valid Id For Updating Blog`,
                error: Object.values(err.error).map(e => e.message)
            })
        }
        else if (err.name === 'ValidationError') {
            res.status(404).json({
                message: `Please Provide Valid Data`,
                error: Object.values(err.error).map(e => e.message)
            })
        }
        else {
            res.status(500).json({
                message: 'Server Issue'
            })
        }
    }
})

app.delete('/api/blogs/:id', async (req, res) => {
    try {
        let { id } = req.params
        let blog = await Blog.findByIdAndDelete(id)
        if (!blog) {
            res.status(404).json({
                message: `Blog with id ${id} is not found`

            })
        }
        res.status(200).json({
            message: 'Blog deleted successfully !!!',
            data: blog
        })

    } catch (err) {
        if (err.name === 'CastError') {
            res.status(404).json({
                message: `Please Provide Valid Id For Updating Blog`,
                error: Object.values(err.error).map(e => e.message)
            })
        }
        else{
            res.status(500).json({
                message : 'Server Issue'
            })
        }
    }
})


async function startServer() {
    if (!process.env.MONGODB_URI) {
        throw new Error('Mongodb URI is not present')
        console.log('Mongodb URI is not present')
    }

    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Mongodb connected successfully !!!')

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT} `)
    })
}

startServer()






