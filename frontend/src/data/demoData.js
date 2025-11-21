// Demo data for the Product Feedback Dashboard
// This file contains sample products and reviews with Indian context

export const products = [
    {
        id: 1,
        name: "Premium Cotton Kurta",
        description: "Handcrafted pure cotton kurta with elegant embroidery work. Perfect for traditional occasions and festivals.",
        price: 1499.00,
        image_url: "https://imagescdn.jaypore.com/img/app/product/3/39903627-18173090.jpg?auto=format&w=600",
        created_at: "2024-01-15T10:30:00Z"
    },
    {
        id: 2,
        name: "Designer Saree Collection",
        description: "Beautiful banarasi silk saree with golden zari work. Traditional craftsmanship meets modern design.",
        price: 3299.00,
        image_url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop&q=60",
        created_at: "2024-01-20T14:20:00Z"
    },
    {
        id: 3,
        name: "Handmade Wooden Wall Art",
        description: "Intricately carved wooden wall hanging depicting traditional Indian motifs. Adds ethnic charm to your home.",
        price: 2499.00,
        image_url: "https://ddassstore.com/cdn/shop/files/Handmade_Wooden_Wall_Hanging_Floral_Tree_for_Wall_decor_DDASS_IR34_600x.jpg?v=1741422990",
        created_at: "2024-02-01T09:15:00Z"
    },
    {
        id: 4,
        name: "Brass Diya Set",
        description: "Set of 5 traditional brass diyas for pooja and festivals. Handcrafted by skilled artisans.",
        price: 899.00,
        image_url: "https://nestasia.in/cdn/shop/files/LampSet_3.jpg?v=1709011242",
        created_at: "2024-02-10T16:45:00Z"
    }
];

export const feedback = [
    {
        id: 1,
        product_id: 1,
        user_name: "Priya Sharma",
        rating: 5,
        comment: "Bahut achha quality hai! Fabric is very soft and comfortable. Perfect for summer wear.",
        created_at: "2024-01-16T11:20:00Z"
    },
    {
        id: 2,
        product_id: 1,
        user_name: "Rajesh Kumar",
        rating: 4,
        comment: "Good product. Embroidery work is nice but sizing could be better. Overall satisfied with purchase.",
        created_at: "2024-01-18T15:30:00Z"
    },
    {
        id: 3,
        product_id: 1,
        user_name: "Anita Desai",
        rating: 5,
        comment: "Excellent quality! Got so many compliments at the wedding. Worth every rupee!",
        created_at: "2024-01-22T10:15:00Z"
    },
    {
        id: 4,
        product_id: 2,
        user_name: "Meera Patel",
        rating: 5,
        comment: "Absolutely stunning saree! The zari work is exquisite. My daughter looked beautiful in it.",
        created_at: "2024-01-25T14:00:00Z"
    },
    {
        id: 5,
        product_id: 2,
        user_name: "Kavita Singh",
        rating: 4,
        comment: "Beautiful saree but a bit heavy. Quality is premium as expected from banarasi silk.",
        created_at: "2024-01-28T09:45:00Z"
    },
    {
        id: 6,
        product_id: 3,
        user_name: "Amit Verma",
        rating: 5,
        comment: "Amazing craft work! Adds a traditional touch to our living room. Highly recommend!",
        created_at: "2024-02-03T16:20:00Z"
    },
    {
        id: 7,
        product_id: 3,
        user_name: "Sunita Reddy",
        rating: 4,
        comment: "Very nice wooden art. Delivery was fast and packaging was excellent.",
        created_at: "2024-02-06T11:30:00Z"
    },
    {
        id: 8,
        product_id: 4,
        user_name: "Ramesh Gupta",
        rating: 5,
        comment: "Perfect for Diwali! Brass quality is top-notch. Will order more for gifts.",
        created_at: "2024-02-12T13:15:00Z"
    },
    {
        id: 9,
        product_id: 4,
        user_name: "Lakshmi Iyer",
        rating: 5,
        comment: "Traditional and beautiful! Using them for daily pooja. Very satisfied with the purchase.",
        created_at: "2024-02-15T10:00:00Z"
    }
];

// Helper function to get products
export const getProducts = () => {
    return new Promise((resolve) => {
        // Simulating API delay for realistic experience
        setTimeout(() => {
            resolve(products);
        }, 300);
    });
};

// Helper function to get product by ID with its feedback
export const getProductById = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const product = products.find(p => p.id === parseInt(id));
            if (product) {
                const productFeedback = feedback.filter(f => f.product_id === parseInt(id));
                resolve({
                    ...product,
                    feedback: productFeedback
                });
            } else {
                reject(new Error('Product not found'));
            }
        }, 300);
    });
};

// Helper function to add feedback
export const addFeedback = (productId, feedbackData) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const newFeedback = {
                id: feedback.length + 1,
                product_id: parseInt(productId),
                user_name: feedbackData.user_name,
                rating: feedbackData.rating,
                comment: feedbackData.comment,
                created_at: new Date().toISOString()
            };
            feedback.push(newFeedback);
            resolve(newFeedback);
        }, 500);
    });
};
