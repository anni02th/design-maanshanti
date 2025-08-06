// import './Footer.css';

import { Link } from "react-router-dom";

function Footer() {
  return (
    // {/* Footer */}
      <footer className="bg-purple-900 text-white py-12 px-6 mt-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-xl font-bold mb-2">Maanshanti</h4>
            <p>Your trusted space for mental wellness and healing.</p>
            <div className="mt-4 flex gap-3">
              <a href="#" className="hover:text-pink-300">Instagram</a>
              <a href="#" className="hover:text-blue-300">Twitter</a>
              <a href="#" className="hover:text-green-300">LinkedIn</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-2">Explore</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:underline">About Us</Link></li>
              <li><Link to="/therapists" className="hover:underline">Therapists</Link></li>
              <li><Link to="/blog" className="hover:underline">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Support</h4>
            <ul className="space-y-2">
              <li><Link to="/faq" className="hover:underline">FAQ</Link></li>
              <li><Link to="/contact" className="hover:underline">Contact</Link></li>
              <li><Link to="/privacy" className="hover:underline">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Newsletter</h4>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="px-3 py-2 rounded-lg text-gray-800"
              />
            <button className="bg-pink-600 text-white rounded-lg px-4 py-2 font-semibold hover:bg-pink-700 transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="text-center text-sm mt-8">© 2025 Maanshanti. All rights reserved.</div>
      </footer>
  );
}

export default Footer;
