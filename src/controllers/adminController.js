import { Quote } from "../models/quoteModel.js";

// Get all quotes with pagination and filtering
export const getQuotes = async (req, res) => {
    try {
        const { 
            page = 1, 
            limit = 10, 
            status = 'all',
            search = '',
            sortBy = 'createdAt',
            order = 'desc'
        } = req.query;

        // Build filter query
        const filter = {};
        if (status !== 'all') filter.status = status;
        
        // Search functionality
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
                { phone: { $regex: search, $options: 'i' } }
            ];
        }

        // Get quotes with pagination
        const quotes = await Quote.find(filter)
            .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);

        // Get total count
        const total = await Quote.countDocuments(filter);

        res.status(200).json({
            success: true,
            data: quotes,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('Error fetching quotes:', error);
        res.status(500).json({ message: 'Failed to fetch quotes' });
    }
};

// Get single quote by ID
export const getQuoteById = async (req, res) => {
    try {
        const quote = await Quote.findById(req.params.id);
        
        if (!quote) {
            return res.status(404).json({ message: 'Quote not found' });
        }
        
        res.status(200).json(quote);
    } catch (error) {
        console.error('Error fetching quote:', error);
        res.status(500).json({ message: 'Failed to fetch quote' });
    }
};
