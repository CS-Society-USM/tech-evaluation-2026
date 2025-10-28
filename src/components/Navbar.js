import React from "react";

const Navbar = () => {
    return(
        <header className="flex justify-between items-center p-5 shadow-md bg-white sticky top-0 z-50">
            {/*Search Bar*/}
            <div className="flex items-center border rounded-full py-2 px-4 shadow-md hover:shadow-lg cursor-pointer">
                <input 
                type="text"
                placeholder="Search"
                className="outline-none flex-grow px-2"
                />
            </div>
        </header>
    );
};

export default Navbar;   