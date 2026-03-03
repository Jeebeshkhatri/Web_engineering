import mongoose from 'mongoose';
const enrollmentSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    course:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    status:{
        type: String,
        enum: ['Active', 'Completed', 'Dropped'],
        default: 'Active'
    },
    completedAt:{
        type: Date,
        default: null
    },
    enrolledAt:{
        type: Date,
        default: Date.now
    }
})