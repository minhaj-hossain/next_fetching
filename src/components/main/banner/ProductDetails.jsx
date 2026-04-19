import React from 'react';
import { FiExternalLink } from 'react-icons/fi';


const ProductDetails = ({ product }) => {
    return (
        <div className="group relative  mx-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">

            {/* Header */}
            <div className="flex items-start justify-between">
                <div>
                    <h2 className="text-2xl font-semibold text-gray-800 tracking-tight">
                        {product.name}
                    </h2>
                    <p className="text-sm text-gray-500">{product.category}</p>
                </div>

                <span className="text-sm font-medium bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                    v{product.version}
                </span>
            </div>

            {/* Description */}
            <p className="mt-4 text-gray-600 leading-relaxed text-sm">
                {product.description}
            </p>

            {/* Info Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6 text-sm">
                <InfoItem label="Developer" value={product.developer} />
                <InfoItem label="Release Date" value={product.release_date} />
                <InfoItem label="Price" value={product.price} />
                <InfoItem label="Rating" value={`⭐ ${product.rating}`} />
                <InfoItem label="Downloads" value={product.downloads} />
                <InfoItem label="Size" value={product.size} />
            </div>

            {/* Platforms */}
            <div className="mt-6">
                <h4 className="text-xs uppercase tracking-wide text-gray-400 mb-2">
                    Platforms
                </h4>
                <div className="flex flex-wrap gap-2">
                    {product.platform.map((p, i) => (
                        <span
                            key={i}
                            className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600"
                        >
                            {p}
                        </span>
                    ))}
                </div>
            </div>

            {/* Features */}
            <div className="mt-6">
                <h4 className="text-xs uppercase tracking-wide text-gray-400 mb-2">
                    Features
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                    {product.features.map((feature, i) => (
                        <li
                            key={i}
                            className="bg-gray-50 px-3 py-2 rounded-md border border-gray-100"
                        >
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Tags + Website */}
            <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, i) => (
                        <span
                            key={i}
                            className="text-xs px-3 py-1 rounded-full border border-gray-200 text-gray-500"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                <a
                    href={product.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                >
                    Visit Website <FiExternalLink />
                </a>
            </div>
        </div>
    );
};

const InfoItem = ({ label, value }) => (
    <div>
        <p className="text-gray-400 text-xs uppercase tracking-wide">{label}</p>
        <p className="text-gray-700 font-medium mt-1">{value}</p>
    </div>
);

export default ProductDetails;