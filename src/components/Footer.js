import React from "react";

const Footer = () => {
    return(
        <footer className="bg-gray-100 text-gray-700 mt-10">
            <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/*Support & Contact*/}
                <div>
                    <h3 className="font-bold mb-2">Support</h3>
                    <ul>
                        <li><a href="#" className="hover:underline">Help Center</a></li>
                        <li><a href="#" className="hover:underline">Get help with a safety issue</a></li>
                        <li><a href="#" className="hover:underline">AirCover</a></li>
                        <li><a href="#" className="hover:underline">Anti-discrimination</a></li>
                        <li><a href="#" className="hover:underline">Disability support</a></li>
                        <li><a href="#" className="hover:underline">Cancellation options</a></li>
                        <li><a href="#" className="hover:underline">Report neighbourhood concern</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold mb-2">Hosting</h3>
                    <ul>
                        <li><a href="#" className="hover:underline">Airbnb your home</a></li>
                        <li><a href="#" className="hover:underline">Airbnb your experience</a></li>
                        <li><a href="#" className="hover:underline">Airbnb your service</a></li>
                        <li><a href="#" className="hover:underline">AirCover for Hosts</a></li>
                        <li><a href="#" className="hover:underline">Hosting resources</a></li>
                        <li><a href="#" className="hover:underline">Community forum</a></li>
                        <li><a href="#" className="hover:underline">Hosting responsibly</a></li>
                        <li><a href="#" className="hover:underline">Airbnb-friendly apartments</a></li>
                        <li><a href="#" className="hover:underline">Join a free Hosting class</a></li>
                        <li><a href="#" className="hover:underline">Find a co-host</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold mb-2">Airbnb</h3>
                    <ul>
                        <li><a href="#" className="hover:underline">2025 Summer Release</a></li>
                        <li><a href="#" className="hover:underline">Newsroom</a></li>
                        <li><a href="#" className="hover:underline">Careers</a></li>
                        <li><a href="#" className="hover:underline">Investors</a></li>
                        <li><a href="#" className="hover:underline">Gift cards</a></li>
                        <li><a href="#" className="hover:underline">Airbnb.org emergency stays</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold mb-2">Contact</h3>
                    <ul>
                        <li><a href="mailto:support@airbnb.com" className="hover:underline">Email</a></li>
                        <li><a href="tel:+0112345678" className="hover:underline">Phone</a></li>
                    </ul>
                </div>

                {/*Social Media*/}
                <div>
                    <h3 className="font-bold mb-2">Follow Us</h3>
                    <div className="flex space-x-4">
                        <a href="#" className="hover:text-blue-600">Facebook</a>
                        <a href="#" className="hover:text-blue-600">Twitter</a>
                        <a href="#" className="hover:text-blue-600">Instagram</a>
                        <a href="#" className="hover:text-blue-600">YouTube</a>
                    </div>
                </div>
            </div>

            <div className="text-center py-4 border-t border-gray-300 mt-4">
                © {new Date().getFullYear()} Airbnb Clone. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;   