import React from "react";

const Card = ({img, title, location, price}) => (
    <div className="border rounded-xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer">
        <img src={img} alt={title} className="h-48 w-full object-cover" />
        <div className="p-4">
            <p className="text-sm text-gray-500">{location}</p>
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-gray-900 font-bold mt-2">{price}</p>
        </div>
    </div>
);

export default Card;   