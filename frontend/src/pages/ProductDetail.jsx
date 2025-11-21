import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../api';
import FeedbackForm from '../components/FeedbackForm';
import { Star, ArrowLeft, MessageSquare, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProduct = async () => {
        try {
            const data = await getProductById(id);
            setProduct(data);
        } catch (err) {
            setError('Failed to load product details.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [id]);

    if (loading) return (
        <div className="flex flex-col justify-center items-center min-h-[60vh]">
            <div className="w-12 h-12 border-3 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-600 text-sm">Loading...</p>
        </div>
    );

    if (error) return (
        <div className="text-center py-20">
            <div className="text-red-500 text-sm font-medium mb-4">{error}</div>
            <Link to="/" className="inline-flex items-center gap-2 text-indigo-600 hover:text-purple-600 text-sm font-medium">
                <ArrowLeft size={16} /> Return Home
            </Link>
        </div>
    );

    if (!product) return <div className="text-center py-20 text-slate-500 text-sm">Product not found</div>;

    const averageRating = product.feedback && product.feedback.length > 0
        ? (product.feedback.reduce((acc, item) => acc + item.rating, 0) / product.feedback.length).toFixed(1)
        : 0;

    return (
        <div className="max-w-6xl mx-auto animate-slide-up">
            <Link to="/" className="inline-flex items-center text-slate-500 hover:text-indigo-600 mb-6 transition-colors text-sm font-medium group">
                <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                <span>Back</span>
            </Link>

            {/* Product Section */}
            <div className="grid lg:grid-cols-2 gap-8 mb-16">
                {/* Product Image */}
                <div className="relative group">
                    <div className="relative bg-white rounded-2xl p-3 shadow-sm border border-slate-200 overflow-hidden">
                        <div className="aspect-square bg-slate-50 rounded-xl overflow-hidden relative">
                            {product.image_url ? (
                                <img
                                    src={product.image_url}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-400">
                                    <p className="text-sm">No Image</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Product Info */}
                <div className="flex flex-col justify-center">
                    <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4 leading-tight">{product.name}</h1>

                    <div className="flex flex-wrap items-center gap-3 mb-4">
                        <div className="flex items-center bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200">
                            <Star className="text-amber-500 w-4 h-4 fill-amber-500 mr-1.5" />
                            <span className="font-semibold text-sm text-amber-700">{averageRating}</span>
                            <span className="mx-1.5 text-amber-300">·</span>
                            <span className="text-amber-700 text-sm">{product.feedback ? product.feedback.length : 0} reviews</span>
                        </div>

                        <div className="flex items-center gap-2 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                            <span className="text-green-700 text-sm font-medium">In Stock</span>
                        </div>
                    </div>

                    <div className="mb-6">
                        <div className="text-3xl font-bold text-slate-900 mb-4">
                            ₹{Number(product.price).toFixed(2)}
                        </div>
                        <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                            {product.description}
                        </p>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                        <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                            <ShieldCheck className="text-indigo-600 mb-2 w-5 h-5" />
                            <span className="text-xs font-semibold text-slate-900">2 Year</span>
                            <span className="text-xs text-slate-500">Warranty</span>
                        </div>

                        <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                            <Truck className="text-indigo-600 mb-2 w-5 h-5" />
                            <span className="text-xs font-semibold text-slate-900">Free</span>
                            <span className="text-xs text-slate-500">Shipping</span>
                        </div>

                        <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                            <RotateCcw className="text-indigo-600 mb-2 w-5 h-5" />
                            <span className="text-xs font-semibold text-slate-900">30 Days</span>
                            <span className="text-xs text-slate-500">Return</span>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-xl font-medium transition-all shadow-md hover:shadow-lg">
                        Add to Cart
                    </button>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="border-t border-slate-200 pt-12">
                <div className="grid lg:grid-cols-12 gap-8">
                    {/* Reviews List */}
                    <div className="lg:col-span-7">
                        <div className="mb-6">
                            <h2 className="text-xl font-semibold text-slate-900 mb-1">Customer Reviews</h2>
                            <p className="text-slate-500 text-sm">
                                {product.feedback ? product.feedback.length : 0} {product.feedback?.length === 1 ? 'review' : 'reviews'}
                            </p>
                        </div>

                        <div className="space-y-4">
                            {product.feedback && product.feedback.length > 0 ? (
                                product.feedback.map((item, index) => (
                                    <div key={item.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow" style={{ animationDelay: `${index * 50}ms` }}>
                                        <div className="flex justify-between items-start mb-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                                                    {item.user_name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-slate-900 text-sm">{item.user_name}</div>
                                                    <div className="text-xs text-slate-400">{new Date(item.created_at).toLocaleDateString()}</div>
                                                </div>
                                            </div>
                                            <div className="flex bg-amber-50 px-2 py-1 rounded-lg">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={12} fill={i < item.rating ? "#F59E0B" : "none"} className={i < item.rating ? "text-amber-500" : "text-slate-300"} />
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-slate-600 text-sm leading-relaxed">{item.comment}</p>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-200">
                                    <MessageSquare className="mx-auto h-10 w-10 text-slate-300 mb-2" />
                                    <p className="text-slate-500 text-sm">No reviews yet</p>
                                    <p className="text-slate-400 text-xs">Be the first to share your thoughts</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Feedback Form */}
                    <div className="lg:col-span-5">
                        <div className="sticky top-20">
                            <FeedbackForm productId={product.id} onFeedbackSubmitted={fetchProduct} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
