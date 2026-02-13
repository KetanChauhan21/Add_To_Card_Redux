import React from "react";
import { useSelector } from "react-redux";
import { getItemSelector } from "../redux/slices/cardSlices";

const Addtocard = () => {
    const items = useSelector(getItemSelector)
    console.log(items)
    const count = items.reduce((a, b) => a + b.price, 0);

    return (
        <div className="bg-gray-100 flex items-center justify-center">
            <div className="bg-white shadow-xl rounded-2xl p-8 w-80 text-center">

                <h1 className="text-2xl font-bold text-gray-800 mb-6">
                    🛒 Cart Summary
                </h1>

                <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-600 font-medium">
                        Total Items:
                    </span>
                    <span className="text-lg font-semibold text-blue-600">
                        {items.length}
                    </span>
                </div>

                <div className="flex justify-between items-center mb-6">
                    <span className="text-gray-600 font-medium">
                        Total Price:
                    </span>
                    <span className="text-lg font-bold text-green-600">
                        ₹{count}
                    </span>
                </div>

                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                    Proceed to Checkout
                </button>

            </div>
        </div>
    );
};

export default Addtocard;
