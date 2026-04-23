import React from "react";
import {
  FaFacebookF,
  FaHouse,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="pt-20 pb-12 bg-black">
      <div className="w-[80%] mx-auto grid items-start grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-8 border-b-[1.5px] border-white/20">
        {/* 1.part */}
        <div>
          <div className="flex items-center space-x-2">
            <div className="md:w-10 md:h-10 w-7 h-7 rounded-full bg-rose-700 text-white flex items-center justify-center flex-col">
              <FaHouse />
            </div>
            <h1 className="text-white font-bold text-sm sm:text-base md:text-xl">
              Paradise Emlak
            </h1>
          </div>
          <p className="text-gray-300 mt-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi
            delectus nam consequatur. Possimus, quasi quo. Tempora earum quas
            esse consectetur numquam nostrum harum magni, sed ipsam, aliquam
            iure excepturi odit!
          </p>
          <p className="text-gray-300 mt-4 font-semibold">example@gmail.com</p>
          <p className="text-gray-300 mt-2 font-semibold">+90 123 456 78 90</p>
          {/* social link */}
          <div className="flex items-center space-x-4 mt-6">
            <FaFacebookF className="w-6 h-6 text-blue-600" />
            <FaTwitter className="w-6 h-6 text-sky-500" />
            <FaYoutube className="w-6 h-6 text-red-700" />
            <FaInstagram className="w-6 h-6 text-pink-600" />
          </div>
        </div>
        {/* 2.part */}
        <div className="md:mx-auto">
          <h1 className="footer__heading">Populer Search</h1>
          <p className="footer__link">Appartment For Rent</p>
          <p className="footer__link">Appartment Low to High</p>
          <p className="footer__link">Offices For Buy</p>
          <p className="footer__link">Offices For Rent</p>
        </div>
        {/* 3.part */}
        <div className="lg:mx-auto">
          <h1 className="footer__heading">Quick Links</h1>
          <p className="footer__link">Terms of use</p>
          <p className="footer__link">Privacy Policy</p>
          <p className="footer__link">Pricing Plan</p>
          <p className="footer__link">Our Services</p>
          <p className="footer__link">Contact Support</p>
          <p className="footer__link">Careers</p>
          <p className="footer__link">FAQs</p>
        </div>
        {/* 4.part */}
        <div className="md:mx-auto">
          <h1 className="footer__heading">Discover</h1>
          <p className="footer__link">Kaş</p>
          <p className="footer__link">Kalkan</p>
          <p className="footer__link">Fethiye</p>
        </div>
      </div>
      <p className="text-center mt-4 text-base text-white/70">
        @Copyright 2026 by OrioNN Development
      </p>
    </div>
  );
};

export default Footer;
