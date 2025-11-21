import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api';
import { ArrowRight, Star } from 'lucide-react';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (error) {
                console.error('Failed to fetch products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center min-h-[60vh]">
                <div className="relative">
                    <div className="w-12 h-12 border-3 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                </div>
                <p className="mt-4 text-slate-600 text-sm">Loading products...</p>
            </div>
        );
    }

    return (
        <div className="animate-slide-up">
            {/* Hero Section - Simplified and Elegant */}
            <div className="relative mb-12 overflow-hidden">
                <div className="text-center max-w-3xl mx-auto relative z-10">
                    <h1 className="text-3xl md:text-4xl font-semibold mb-4 leading-tight text-slate-900">
                        Premium Products
                    </h1>

                    <p className="text-base text-slate-600 mb-6 leading-relaxed max-w-xl mx-auto">
                        Curated collection of quality products designed for modern living.
                    </p>
                </div>
            </div>

            {/* Product Grid - Cleaner Design */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product, index) => (
                    <Link key={product.id} to={`/products/${product.id}`} className="group block h-full animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                        <div className="relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col group-hover:-translate-y-1">
                            {/* Subtle Shine Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none z-10"></div>

                            <div className="relative z-0 bg-white rounded-2xl overflow-hidden h-full flex flex-col">
                                {/* Image Container */}
                                <div className="relative aspect-[4/3] bg-slate-50 overflow-hidden">
                                    {product.image_url ? (
                                        <img
                                            src={product.image_url}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-slate-300">
                                            <span className="text-sm">No Image</span>
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="p-5 flex-1 flex flex-col">
                                    <h3 className="text-base font-semibold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-1">
                                        {product.name}
                                    </h3>

                                    <p className="text-slate-500 text-sm mb-4 line-clamp-2 flex-1 leading-relaxed">
                                        {product.description}
                                    </p>

                                    {/* Price and CTA */}
                                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                                        <div>
                                            <div className="text-lg font-bold text-slate-900">
                                                ₹{Number(product.price).toFixed(2)}
                                            </div>
                                        </div>

                                        <div className="flex items-center text-sm font-medium text-indigo-600 group-hover:text-purple-600 transition-colors">
                                            View <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
