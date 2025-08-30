import { MdLightMode, MdNotListedLocation, MdOutlineLocationOn, MdPhoneAndroid } from 'react-icons/md';
import { BsTwitter, BsLinkedin } from 'react-icons/bs';
import { ImFacebook2 } from 'react-icons/im';
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="footer bg-white text-gray-800 py-16 mt-24 border-t border-gray-200">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between gap-12">
        
        {/* Logo and Address Section */}
        <div className="footer-logo flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Taste of Elegance</h2>
          <p className="text-lg mb-4 text-gray-700">Bringing you fresh, delectable meals with love.</p>
          <div className="flex items-center gap-3 mb-4">
            <MdOutlineLocationOn size="24px" className="text-green-500" />
            <p className="text-sm">Main Street, Port Harcourt, Nigeria</p>
          </div>
          <div className="flex items-center gap-3">
            <MdPhoneAndroid size="24px" className="text-green-500" />
            <p className="text-sm">(+234) 814-3639-500</p>
          </div>
        </div>

        {/* Navigation Links Section */}
        <div className="footer-links flex flex-col md:flex-row gap-12 justify-center md:justify-start">
          <div className="flex flex-col items-center md:items-start">
            <p className="font-semibold mb-4 text-gray-900">Quick Links</p>
            <ul className="text-sm space-y-2">
             <Link to={"/"}><li className="hover:text-green-500 cursor-pointer">Home</li></Link> 
             <Link to={"/order"}><li className="hover:text-green-500 cursor-pointer">Menu</li></Link> 
            <Link to={"/reserve"}> <li className="hover:text-green-500 cursor-pointer">Order Online</li></Link> 
            <Link to={"/about"}><li className="hover:text-green-500 cursor-pointer">About Us</li></Link>  
            </ul>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <p className="font-semibold mb-4 text-gray-900">Connect With Us</p>
            <ul className="text-sm space-y-2">
             <Link to={'/contact'}><li className="hover:text-green-500 cursor-pointer">Contact Us</li></Link> 
              <li className="hover:text-green-500 cursor-pointer">FAQ</li>
              <li className="hover:text-green-500 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-green-500 cursor-pointer">Terms of Service</li>
            </ul>
          </div>
        </div>

        {/* Social Media Links Section */}
        <div className="footer-social flex flex-col items-center md:items-end">
          <p className="font-semibold mb-4 text-gray-900">Follow Us</p>
          <div className="flex gap-6 text-2xl text-gray-600">
            <BsTwitter className="hover:text-blue-500 cursor-pointer transition-colors" />
            <ImFacebook2 className="hover:text-blue-600 cursor-pointer transition-colors" />
            <BsLinkedin className="hover:text-blue-700 cursor-pointer transition-colors" />
          </div>
        </div>
      </div>

      {/* Bottom Copyright Section */}
      <div className="footer-bottom text-center mt-12 pt-8 border-t border-gray-300">
        <p className="text-sm text-gray-600">
          &copy; {new Date().getFullYear()} Taste of Elegance. All rights reserved.
        </p>
        <blockquote className='leading-relaxed italic'>Copyright: Omakwa-G</blockquote>
      </div>
    </div>
  );
}

export default Footer;
