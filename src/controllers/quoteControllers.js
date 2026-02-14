import { Quote } from "../models/quoteModel.js"; // Added .js extension

export const createQuote = async (req, res) => {
    try {
        const { name, email, phone, requirement } = req.body;
        
        // Validate required fields
        if (!name || !email || !phone || !requirement) {
            return res.status(400).json({ 
                message: 'All fields are required' 
            });
        }

        const quote = new Quote({ name, email, phone, requirement });
        await quote.save();
        
        res.status(201).json({ 
            message: 'Quote created successfully', 
            quote 
        });
    } catch (error) {
        console.error('Error creating quote:', error);
        
        // Handle validation errors
        if (error.name === 'ValidationError') {
            return res.status(400).json({ 
                message: 'Validation failed', 
                errors: Object.values(error.errors).map(err => err.message)
            });
        }
        
        res.status(500).json({ 
            message: 'Failed to create quote',
            error: error.message 
        });
    }
}

export const getQuotes = async (req, res) => {
    try {
        const quotes = await Quote.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: quotes.length,
            quotes
        });
    } catch (error) {
        console.error('Error fetching quotes:', error);
        res.status(500).json({ 
            message: 'Failed to fetch quotes',
            error: error.message 
        });
    }
}

export const getQuotesId = async (req, res) => {
    try {
        const quote = await Quote.findById(req.params.id);
        
        if (!quote) {
            return res.status(404).json({ 
                message: 'Quote not found' 
            });
        }
        
        res.status(200).json({ 
            success: true, 
            quote 
        });
    } catch (error) {
        console.error('Error fetching quote:', error);
        
        // Handle invalid ObjectId error
        if (error.kind === 'ObjectId') {
            return res.status(400).json({ 
                message: 'Invalid quote ID' 
            });
        }
        
        res.status(500).json({ 
            message: 'Failed to fetch quote',
            error: error.message 
        });
    }
}