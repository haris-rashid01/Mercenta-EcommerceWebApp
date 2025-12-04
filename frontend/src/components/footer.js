import React, { forwardRef, useContext } from 'react';
import { ThemeContext } from '../context/themeContext';

// Icons for social links
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const Myfooter = forwardRef((props, ref) => {
  const { theme } = useContext(ThemeContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    console.log("Feedback form submitted!");
  };

  return (
    <footer 
      ref={ref} 
      // The theme style is kept for context, but Tailwind classes define the look
      style={{ background: theme.footerBg, color: theme.text }}
      className="bg-gray-800 text-gray-300"
    >
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Column 1: Contact Information */}
          <div className="pr-0 md:pr-8">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Get in Touch
            </h2>
            <p className="mt-4 text-gray-400">
              Have a question or some feedback? We'd love to hear from you. Contact us directly or use the form.
            </p>
            <div className="mt-6 space-y-2">
              <p className="flex items-center text-gray-400">
                <strong>Email:</strong><span className="ml-2">sample.channel@gmail.com</span>
              </p>
              <p className="flex items-center text-gray-400">
                <strong>Phone:</strong><span className="ml-2">03214385757</span>
              </p>
            </div>
          </div>

          {/* Column 2: Feedback Form */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Send a Message
            </h2>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label htmlFor="footer-email" className="sr-only">Email</label>
                <input
                  type="email"
                  name="email"
                  id="footer-email"
                  placeholder="Your Email"
                  required
                  className="w-full bg-gray-700 border border-gray-600 rounded-md py-2.5 px-4 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                />
              </div>
              <div>
                <label htmlFor="comment" className="sr-only">Comment</label>
                <textarea
                  name="comment"
                  id="comment"
                  rows="4"
                  placeholder="Your Comment"
                  required
                  className="w-full bg-gray-700 border border-gray-600 rounded-md py-2.5 px-4 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full md:w-auto bg-indigo-600 text-white font-bold py-2.5 px-6 rounded-md hover:bg-indigo-700 active:scale-95 transition-all"
              >
                Submit
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar: Copyright and Socials */}
        <div className="mt-12 border-t border-gray-700 pt-8 flex flex-col sm:flex-row-reverse justify-between items-center gap-4">
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaFacebook size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaTwitter size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaInstagram size={20} /></a>
          </div>
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Your E-Commerce App. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
});

export default Myfooter;