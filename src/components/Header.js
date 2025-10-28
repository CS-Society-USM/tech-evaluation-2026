import React from "react";

const Header = () => {
    return(
        <header className="bg-white shadow-md sticky top-0 z-50">
            {/*Top navigation*/}
            <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
                {/*Left: Airbnb Logo*/}
                <div className="flex items-center">
                    <img src="/AirbnbLogo.png" alt="Airbnb Logo" className="h-10 cursor-pointer"/>
                </div>
                {/*Center: Selection Menu*/}
                <div className="flex space-x-6">
                    <button className="text-gray-700 font-semibold hover:text-black">Homes</button>
                    <button className="text-gray-700 font-semibold hover:text-black">Experiences</button>
                    <button className="text-gray-700 font-semibold hover:text-black">Services</button>
                </div>
                {/*Right: Buttons*/}
                <div className="flex space-x-4">
                    {/*Internet/Language Button*/}
                    <button className="p-2 rounded-full hover:bg-gray-100">
                        🌐 
                    </button>
                    {/*Tools/More Button*/}
                    <button className="p-2 rounded-full hover:bg-gray-100">
                        ☰
                    </button>
                </div>
            </div>

            {/*Search space below*/}
            <div className="bg-gray-100 py-8">
                <div className="max-w-3xl mx-auto flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-4">
                    {/*Where*/}
                    <input
                    type="text"
                    placeholder="Where"
                    className="p-3 rounded-lg border border-gray-300 w-full md:w-64 focus:outline-none"
                    />
                    {/*When*/}
                    <input 
                    type="text"
                    placeholder="When"
                    className="p-3 rounded-lg border border-gray-300 w-full md:w-64 focus:outline-none"
                    />
                    {/*Who*/}
                    <input 
                    type="text"
                    placeholder="Who"
                    className="p-3 rounded-lg border border-gray-300 w-full md:w-64 focus:outline-none"
                    />
                    <button className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600">
                        Search   
                    </button>
                </div>
                
            </div>
        </header>
    );
};

export default Header;   
    
