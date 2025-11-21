// This file can switch between using real API calls or demo data
// OPTION 1: Using Demo Data (Currently Active)
// Import demo data functions instead of making real API calls
import { getProducts as getDemoProducts, getProductById as getDemoProductById, addFeedback as addDemoFeedback } from './data/demoData';

export const getProducts = async () => {
    // Using demo data - no backend required
    return await getDemoProducts();
};

export const getProductById = async (id) => {
    // Using demo data - no backend required
    return await getDemoProductById(id);
};

export const submitFeedback = async (id, feedbackData) => {
    // Using demo data - feedback stored in memory only
    return await addDemoFeedback(id, feedbackData);
};


// OPTION 2: Using Real API (Currently Commented)
// Uncomment below code and comment above code to use real backend API

/*
import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

export const getProducts = async () => {
    // Fetch all products from backend database
    const response = await axios.get(`${API_URL}/products`);
    return response.data;
};

export const getProductById = async (id) => {
    // Fetch single product with all its feedback from database
    const response = await axios.get(`${API_URL}/products/${id}`);
    return response.data;
};

export const submitFeedback = async (id, feedbackData) => {
    // Submit new feedback to backend and save in database
    const response = await axios.post(`${API_URL}/products/${id}/feedback`, feedbackData);
    return response.data;
};
*/
