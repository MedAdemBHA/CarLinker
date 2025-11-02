import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { products, categories } from '@/data/shopProducts';

const ShopList = () => {
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
    const [sortBy, setSortBy] = useState<string>('best-match');

    const filteredProducts = useMemo(() => {
        let filtered = products.filter((product) => {
            const categoryMatch =
                selectedCategory === 'All' || product.category === selectedCategory;
            const priceMatch =
                product.price >= priceRange[0] && product.price <= priceRange[1];
            return categoryMatch && priceMatch;
        });

        // Sort products
        if (sortBy === 'price-low') {
            filtered = filtered.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            filtered = filtered.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating') {
            filtered = filtered.sort((a, b) => b.rating - a.rating);
        }

        return filtered;
    }, [selectedCategory, priceRange, sortBy]);

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, index) => (
            <FiStar
                key={index}
                className={`text-sm ${
                    index < rating
                        ? 'text-yellow-500 fill-yellow-500'
                        : 'text-gray-300'
                }`}
            />
        ));
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[280px] overflow-hidden">
                <img
                    src="https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=1600&h=600&dpr=1"
                    alt="Shop"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/70 to-gray-900/60"></div>
                <div className="relative z-10 flex h-full items-center justify-center">
                    <div className="text-center text-white px-6">
                        <h1 className="text-4xl md:text-5xl font-bold mb-2 uppercase tracking-wider">
                            Our Shop List
                        </h1>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Sidebar Filters */}
                        <aside className="lg:w-80 flex-shrink-0">
                            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
                                {/* Categories */}
                                <div className="mb-8">
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                                        Categories
                                    </h3>
                                    <div className="space-y-3">
                                        <label className="flex items-center cursor-pointer group">
                                            <input
                                                type="radio"
                                                name="category"
                                                checked={selectedCategory === 'All'}
                                                onChange={() => setSelectedCategory('All')}
                                                className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="ml-3 text-gray-700 group-hover:text-blue-600 transition-colors">
                                                All Products ({products.length})
                                            </span>
                                        </label>
                                        {categories.map((cat) => (
                                            <label
                                                key={cat.name}
                                                className="flex items-center cursor-pointer group"
                                            >
                                                <input
                                                    type="radio"
                                                    name="category"
                                                    checked={selectedCategory === cat.name}
                                                    onChange={() =>
                                                        setSelectedCategory(cat.name)
                                                    }
                                                    className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                                />
                                                <span className="ml-3 text-gray-700 group-hover:text-blue-600 transition-colors">
                                                    {cat.name} ({cat.count})
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Range */}
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                                        Price
                                    </h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between text-sm">
                                            <div>
                                                <label className="text-gray-600 block mb-1">
                                                    Min price
                                                </label>
                                                <input
                                                    type="number"
                                                    value={priceRange[0]}
                                                    onChange={(e) =>
                                                        setPriceRange([
                                                            Number(e.target.value),
                                                            priceRange[1],
                                                        ])
                                                    }
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            </div>
                                            <div className="mx-2 mt-6">-</div>
                                            <div>
                                                <label className="text-gray-600 block mb-1">
                                                    Max price
                                                </label>
                                                <input
                                                    type="number"
                                                    value={priceRange[1]}
                                                    onChange={(e) =>
                                                        setPriceRange([
                                                            priceRange[0],
                                                            Number(e.target.value),
                                                        ])
                                                    }
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            </div>
                                        </div>
                                        <input
                                            type="range"
                                            min="0"
                                            max="2000"
                                            value={priceRange[1]}
                                            onChange={(e) =>
                                                setPriceRange([
                                                    priceRange[0],
                                                    Number(e.target.value),
                                                ])
                                            }
                                            className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                        />
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Products Grid */}
                        <main className="flex-1">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-6">
                                <p className="text-gray-600">
                                    Showing{' '}
                                    <span className="font-semibold text-gray-900">
                                        1 to {filteredProducts.length}
                                    </span>{' '}
                                    of{' '}
                                    <span className="font-semibold text-gray-900">
                                        {filteredProducts.length}
                                    </span>{' '}
                                    vehicles
                                </p>
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-600 text-sm">Sort by:</span>
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                    >
                                        <option value="best-match">Best Match</option>
                                        <option value="price-low">Price: Low to High</option>
                                        <option value="price-high">Price: High to Low</option>
                                        <option value="rating">Highest Rated</option>
                                    </select>
                                </div>
                            </div>

                            {/* Products Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
                                    >
                                        {/* Product Image */}
                                        <div className="relative h-64 bg-gray-100 overflow-hidden">
                                            <Link to={`/shop/${product.id}`}>
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                />
                                            </Link>
                                            <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-blue-50 transition-colors">
                                                <FiHeart className="text-gray-600 hover:text-blue-600" />
                                            </button>
                                        </div>

                                        {/* Product Info */}
                                        <div className="p-5">
                                            <Link to={`/shop/${product.id}`}>
                                                <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors line-clamp-2">
                                                    {product.name}
                                                </h3>
                                            </Link>

                                            {/* Price */}
                                            <div className="flex items-center gap-2 mb-3">
                                                {product.originalPrice && (
                                                    <span className="text-gray-400 line-through text-sm">
                                                        ${product.originalPrice}
                                                    </span>
                                                )}
                                                <span className="text-2xl font-bold text-blue-600">
                                                    ${product.price}
                                                </span>
                                            </div>

                                            {/* Rating */}
                                            <div className="flex items-center gap-1 mb-4">
                                                {renderStars(product.rating)}
                                            </div>

                                            {/* Add to Cart Button */}
                                            <button className="w-full bg-white border-2 border-gray-300 hover:border-blue-600 hover:bg-blue-50 text-gray-700 hover:text-blue-600 font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
                                                <FiShoppingCart />
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Empty State */}
                            {filteredProducts.length === 0 && (
                                <div className="text-center py-16">
                                    <p className="text-xl text-gray-600">
                                        No products found matching your criteria.
                                    </p>
                                </div>
                            )}
                        </main>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ShopList;
