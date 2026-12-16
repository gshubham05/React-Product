import React from "react";

function Footer() {
  return (
    <footer className="bg-emerald-950 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Green<span className="text-emerald-400">Auth</span>
          </h2>

          <p className="text-emerald-200 text-sm leading-7">
            A simple and secure authentication experience. Manage your account
            with ease and stay connected.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-5">Quick Links</h3>

          <ul className="space-y-3 text-sm">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/login">Login</a>
            </li>
            <li>
              <a href="/register">Register</a>
            </li>
            <li>
              <a href="/about">About Us</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-5">Support</h3>

          <ul className="space-y-3 text-sm">
            <li>
              <a href="/help">Help Center</a>
            </li>
            <li>
              <a href="/contact">Contact Us</a>
            </li>
            <li>
              <a href="/privacy">Privacy Policy</a>
            </li>
            <li>
              <a href="/terms">Terms & Conditions</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-5">
            Get In Touch
          </h3>

          <p className="text-emerald-200 text-sm mb-3">
            Have questions? We'd love to hear from you.
          </p>

          <a href="mailto:support@example.com" className="text-white text-sm">
            support@example.com
          </a>

          <div className="flex gap-4 mt-6">
            <a
              href="https://github.com"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center "
            >
              Git
            </a>

            <a
              href="https://linkedin.com"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center"
            >
              In
            </a>

            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center "
            >
              Ig
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-emerald-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-emerald-300 text-sm">
            © {new Date().getFullYear()} GreenAuth. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
