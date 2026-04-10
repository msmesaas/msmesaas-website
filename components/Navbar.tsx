"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { products } from "@/lib/products";

const productIcons: Record<string, string> = {
  momantza: "🗓️",
  latrexa: "🏥",
  appointza: "⏰",
  dailroam: "✈️",
  eazysaas: "🚀",
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsProductsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Logo size="md" />

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {/* Products Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsProductsOpen(!isProductsOpen)}
                className="flex items-center gap-1.5 text-gray-600 font-medium text-sm hover:text-primary transition-colors duration-200"
                aria-expanded={isProductsOpen}
                aria-haspopup="true"
              >
                Products
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${isProductsOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown */}
              {isProductsOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[520px] bg-white rounded-2xl shadow-xl border border-gray-100 p-4 grid grid-cols-2 gap-2">
                  {/* Header */}
                  <div className="col-span-2 pb-3 mb-1 border-b border-gray-100">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">All Products</p>
                  </div>

                  {products.map((product) => (
                    <Link
                      key={product.id}
                      href={product.href}
                      onClick={() => setIsProductsOpen(false)}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors duration-150 group"
                    >
                      <span className="text-2xl flex-shrink-0 mt-0.5">
                        {productIcons[product.id]}
                      </span>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm group-hover:text-primary transition-colors">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                          {product.tagline}
                        </p>
                      </div>
                    </Link>
                  ))}

                  {/* Footer */}
                  <div className="col-span-2 pt-3 mt-1 border-t border-gray-100">
                    <Link
                      href="/products"
                      onClick={() => setIsProductsOpen(false)}
                      className="flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                    >
                      View all products
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/about" className="text-gray-600 font-medium text-sm hover:text-primary transition-colors duration-200">
              About
            </Link>
            <Link href="/contact" className="text-gray-600 font-medium text-sm hover:text-primary transition-colors duration-200">
              Contact
            </Link>
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-primary text-white font-semibold text-sm transition-all duration-200 hover:bg-primary-dark hover:shadow-lg hover:-translate-y-0.5"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 max-h-screen overflow-y-auto">
          <div className="px-4 pt-4 pb-6 space-y-1">
            {/* Products */}
            <div>
              <button
                onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                Products
                <svg
                  className={`w-5 h-5 transition-transform duration-200 ${isMobileProductsOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isMobileProductsOpen && (
                <div className="mt-1 ml-4 space-y-1">
                  {products.map((product) => (
                    <Link
                      key={product.id}
                      href={product.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      <span>{productIcons[product.id]}</span>
                      <span className="font-medium text-sm">{product.name}</span>
                    </Link>
                  ))}
                  <Link
                    href="/products"
                    onClick={() => setIsMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-primary font-semibold text-sm hover:bg-primary-light transition-colors"
                  >
                    View all products →
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={() => setIsMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              Contact
            </Link>

            <div className="pt-4">
              <Link
                href="/contact"
                onClick={() => setIsMobileOpen(false)}
                className="block w-full text-center px-5 py-3 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition-all"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
