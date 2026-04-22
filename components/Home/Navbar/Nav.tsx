"use client";
import React, { useEffect, useState } from "react";
import { FaHouse } from "react-icons/fa6";
import Link from "next/link";
import { HiBars3BottomRight } from "react-icons/hi2";
import { navLinks } from "@/constant/constant";

type Props = {
  openNav: () => void;
};

const Nav = ({ openNav }: Props) => {
  const [navBg, setNavBg] = useState(false);

  useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) setNavBg(true);
      if (window.scrollY < 90) setNavBg(false);
    };
    window.addEventListener("scroll", handler);
    return () => {
      window.removeEventListener("scroll", handler);
    };
  }, []);

  return (
    <div
      className={`fixed ${navBg ? "bg-gray-800" : ""} h-[10vh] z-100 w-full transition-all duration-200`}
    >
      <div className="flex items-center h-full justify-between w-[95%] sm:w-[90%] xl:w-[80%] mx-auto">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="md:w-10 md:h-10 w-7 h-7 rounded-full bg-rose-700 text-white flex items-center justify-center flex-col">
            <FaHouse />
          </div>
          <h1 className="text-white font-bold text-sm sm:text-base md:text-xl">
            Paradise Emlak
          </h1>
        </div>
        {/* Navigation Links */}
        <div className="lg:flex items-center space-x-14 text-white hidden">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="font-medium hover:text-yellow-300"
            >
              {link.name}
            </Link>
          ))}
        </div>
        {/* Burger Menu */}
        <div className="lg:hidden">
          <HiBars3BottomRight
            onClick={openNav}
            className="sm:w-8 sm:h-8 w-6 h-6 cursor-pointer text-white lg:hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default Nav;
