import mongoose from "mongoose";

const quoteSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        maxlength: [100, 'Name must be less than 100 characters'], // Fixed typo
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        maxlength: [255, 'Email must be less than 255 characters'], // Fixed typo and message
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    phone:{
        type: String,
        required: [true, 'Phone number is required'],
        trim: true,
        maxlength: [12, 'Phone number must be less than 12 characters'], // Fixed typo
    },
    requirement: {
        type: String,
        required: [true, 'Requirement is required'],
        trim: true,
        maxlength: [500, 'Requirement must be less than 500 characters'], // Fixed typo
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: { // Fixed typo: updateAt → updatedAt
        type: Date,
        default: Date.now,
    },
});

quoteSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

export const Quote = mongoose.model('Quote', quoteSchema);