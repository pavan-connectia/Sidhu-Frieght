import express from "express";
import { getQuotes, getQuotesId, createQuote } from "../controllers/quoteControllers.js"; // Added .js extension

const router = express.Router();

router.get('/', getQuotes);
router.get('/:id', getQuotesId);
router.post('/', createQuote);

export default router;