import Link from 'next/link';
import React from 'react';

const PostCard = ({ item }) => {

    const { name, id, description } = item;

    console.log(item)

    return (
        <Link href={`/${id}`} className=" bg-white border border-gray-200 rounded-lg shadow-md p-5 font-sans">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-4 border-b pb-2">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-tighter">

                </span>
                <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                    {id}
                </span>
            </div>

            {/* Content Section */}
            <div className="space-y-3">
                <h2 className="text-xl font-semibold text-gray-900 capitalize leading-tight">
                    {name}
                </h2>

                <p className="text-gray-600 text-sm leading-relaxed">
                    {description}
                </p>
            </div>

            {/* Footer / Action Section */}
            <div className="mt-5 pt-3 border-t border-gray-100 flex justify-end">
                <button className="text-sm font-medium text-blue-500 hover:text-blue-700 transition-colors">
                    Read More →
                </button>
            </div>
        </Link>
    );
};

export default PostCard;