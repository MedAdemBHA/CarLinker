import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiStar, FiMinus, FiPlus, FiCheck } from 'react-icons/fi';
import { products } from '@/data/shopProducts';

const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const product = products.find((p) => p.id === Number(id));
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);
    const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description');

    if (!product) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        Product Not Found
                    </h2>
                    <Link
                        to="/shop"
                        className="text-blue-600 hover:text-blue-700 font-semibold"
                    >
                        Back to Shop
                    </Link>
                </div>
            </div>
        );
    }

    const productImages = product.images || [product.image];

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, index) => (
            <FiStar
                key={index}
                className={`text-lg ${
                    index < rating
                        ? 'text-yellow-500 fill-yellow-500'
                        : 'text-gray-300'
                }`}
            />
        ));
    };

    const handleQuantityChange = (delta: number) => {
        setQuantity(Math.max(1, quantity + delta));
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[240px] overflow-hidden">
                <img
                    src="https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=1600&h=600&dpr=1"
                    alt="Product Details"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/70 to-gray-900/60"></div>
                <div className="relative z-10 flex h-full items-center justify-center">
                    <div className="text-center text-white px-6">
                        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-wider">
                            Product Details
                        </h1>
                    </div>
                </div>
            </section>

            {/* Product Details */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 mb-16">
                        {/* Product Images */}
                        <div className="space-y-4">
                            {/* Main Image */}
                            <div className="relative h-[500px] bg-gray-100 rounded-3xl overflow-hidden">
                                <img
                                    src={productImages[selectedImage]}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Thumbnail Images */}
                            {productImages.length > 1 && (
                                <div className="grid grid-cols-3 gap-4">
                                    {productImages.map((img, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedImage(index)}
                                            className={`h-32 bg-gray-100 rounded-2xl overflow-hidden border-2 transition-all ${
                                                selectedImage === index
                                                    ? 'border-blue-600'
                                                    : 'border-transparent hover:border-gray-300'
                                            }`}
                                        >
                                            <img
                                                src={img}
                                                alt={`${product.name} ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Product Info */}
                        <div className="space-y-6">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 uppercase">
                                    {product.name}
                                </h1>

                                {/* Price */}
                                <div className="flex items-center gap-3 mb-4">
                                    {product.originalPrice && (
                                        <span className="text-2xl text-gray-400 line-through">
                                            ${product.originalPrice}
                                        </span>
                                    )}
                                    <span className="text-4xl font-bold text-blue-600">
                                        ${product.price}
                                    </span>
                                </div>

                                {/* Short Description */}
                                <p className="text-gray-600 leading-relaxed mb-6">
                                    {product.description.substring(0, 200)}...
                                </p>
                            </div>

                            {/* Quantity Selector */}
                            <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
                                <div className="flex items-center border-2 border-gray-300 rounded-xl overflow-hidden">
                                    <button
                                        onClick={() => handleQuantityChange(-1)}
                                        className="px-4 py-3 hover:bg-gray-100 transition-colors"
                                    >
                                        <FiMinus />
                                    </button>
                                    <span className="px-6 py-3 font-semibold text-lg border-x-2 border-gray-300">
                                        {quantity}
                                    </span>
                                    <button
                                        onClick={() => handleQuantityChange(1)}
                                        className="px-4 py-3 hover:bg-gray-100 transition-colors"
                                    >
                                        <FiPlus />
                                    </button>
                                </div>
                                <button className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-xl hover:shadow-blue-500/40 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
                                    <FiShoppingCart className="text-xl" />
                                    Add to Cart
                                </button>
                                <button className="w-14 h-14 border-2 border-gray-300 hover:border-blue-600 hover:bg-blue-50 rounded-xl flex items-center justify-center transition-all">
                                    <FiHeart className="text-xl text-gray-600 hover:text-blue-600" />
                                </button>
                            </div>

                            {/* Product Meta */}
                            <div className="space-y-3 text-sm">
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold text-gray-900">SKU:</span>
                                    <span className="text-gray-600">{product.sku}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold text-gray-900">
                                        Category:
                                    </span>
                                    <span className="text-gray-600">{product.category}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold text-gray-900">Tags:</span>
                                    <div className="flex gap-2">
                                        {product.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Guarantee */}
                            <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4 flex items-start gap-3">
                                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                                    <FiCheck className="text-white text-xl" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-1">
                                        Guarantee Safe Checkout
                                    </h4>
                                    <div className="flex gap-2 mt-2">
                                        <img
                                            src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
                                            alt="PayPal"
                                            className="h-6"
                                        />
                                        <img
                                            src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg"
                                            alt="Visa"
                                            className="h-6"
                                        />
                                        <img
                                            src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                                            alt="Mastercard"
                                            className="h-6"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs Section */}
                    <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
                        {/* Tab Headers */}
                        <div className="border-b border-gray-200">
                            <div className="flex">
                                <button
                                    onClick={() => setActiveTab('description')}
                                    className={`flex-1 py-4 px-6 font-semibold text-lg transition-all ${
                                        activeTab === 'description'
                                            ? 'text-blue-600 border-b-4 border-blue-600'
                                            : 'text-gray-600 hover:text-gray-900'
                                    }`}
                                >
                                    Description
                                </button>
                                <button
                                    onClick={() => setActiveTab('reviews')}
                                    className={`flex-1 py-4 px-6 font-semibold text-lg transition-all ${
                                        activeTab === 'reviews'
                                            ? 'text-blue-600 border-b-4 border-blue-600'
                                            : 'text-gray-600 hover:text-gray-900'
                                    }`}
                                >
                                    Reviews (0)
                                </button>
                            </div>
                        </div>

                        {/* Tab Content */}
                        <div className="p-8">
                            {activeTab === 'description' && (
                                <div className="space-y-4">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                        Description
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {product.description}
                                    </p>
                                    <p className="text-gray-600 leading-relaxed">
                                        This product features high-quality construction and
                                        materials designed to provide long-lasting performance
                                        and reliability. Perfect for automotive enthusiasts
                                        looking to upgrade their vehicle with premium
                                        components.
                                    </p>
                                    <div className="mt-6 pt-6 border-t border-gray-200">
                                        <h4 className="font-semibold text-gray-900 mb-3">
                                            Key Features:
                                        </h4>
                                        <ul className="space-y-2 text-gray-600">
                                            <li className="flex items-start gap-2">
                                                <FiCheck className="text-green-500 mt-1 flex-shrink-0" />
                                                <span>Premium quality materials</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <FiCheck className="text-green-500 mt-1 flex-shrink-0" />
                                                <span>Easy installation process</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <FiCheck className="text-green-500 mt-1 flex-shrink-0" />
                                                <span>Compatible with most vehicle models</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <FiCheck className="text-green-500 mt-1 flex-shrink-0" />
                                                <span>
                                                    Backed by manufacturer warranty
                                                </span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'reviews' && (
                                <div className="text-center py-12">
                                    <div className="flex items-center justify-center gap-2 mb-4">
                                        {renderStars(product.rating)}
                                        <span className="text-2xl font-bold text-gray-900 ml-2">
                                            {product.rating}.0
                                        </span>
                                    </div>
                                    <p className="text-gray-600 mb-6">
                                        No reviews yet. Be the first to review this product!
                                    </p>
                                    <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-xl hover:shadow-blue-500/40 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300">
                                        Write a Review
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ProductDetail;
