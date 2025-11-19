import Link from "next/link";
import React from "react";

const Products = () => {
  return (
    <div className="min-h-screen bg-black text-white py-10">
      <h1 className="text-3xl font-medium  text-center mb-2 font-poppins">
        New Arrivals
      </h1>
      <p className=" mb-10 font-poppins text-center">
        Explore the latest additions to our collection.
      </p>
      <div className="flex flex-col gap-10">
        <section className="flex flex-wrap items-center justify-center gap-6">
          <Link href="/products/1" className="group w-56">
            <img
              className="rounded-lg w-full group-hover:shadow-xl hover:-translate-y-0.5 duration-300 transition-all h-72 object-cover object-top"
              src="https://images.unsplash.com/photo-1598554747436-c9293d6a588f?q=80&w=500&auto=format&fit=crop"
              alt="image"
            />
            <p className="text-sm mt-2">White crew-Neck T-Shirt</p>
            <p className="text-xl">$ 29.00</p>
          </Link>
          <Link href="/products/1" className="group w-56">
            <img
              className="rounded-lg w-full group-hover:shadow-xl hover:-translate-y-0.5 duration-300 transition-all h-72 object-cover object-right"
              src="https://images.unsplash.com/photo-1508427953056-b00b8d78ebf5?q=80&w=600&auto=format&fit=crop"
              alt="image"
            />
            <p className="text-sm mt-2">White crew-Neck T-Shirt</p>
            <p className="text-xl">$ 39.00</p>
          </Link>
          <Link href="/products/1" className="group w-56">
            <img
              className="rounded-lg w-full group-hover:shadow-xl hover:-translate-y-0.5 duration-300 transition-all h-72 object-cover object-right"
              src="https://images.unsplash.com/photo-1608234807905-4466023792f5?q=80&w=735&auto=format&fit=crop"
              alt="image"
            />
            <p className="text-sm mt-2">White crew-Neck T-Shirt</p>
            <p className="text-xl">$ 29.00</p>
          </Link>
          <Link href="/products/1" className="group w-56">
            <img
              className="rounded-lg w-full group-hover:shadow-xl hover:-translate-y-0.5 duration-300 transition-all h-72 object-cover object-right"
              src="https://images.unsplash.com/photo-1667243038099-b257ab263bfd?q=80&w=687&auto=format&fit=crop"
              alt="image"
            />
            <p className="text-sm mt-2">White crew-Neck T-Shirt</p>
            <p className="text-xl">$ 49.00</p>
          </Link>
        </section>
        <section className="flex flex-wrap items-center justify-center gap-6">
          <a href="#" className="group w-56">
            <img
              className="rounded-lg w-full group-hover:shadow-xl hover:-translate-y-0.5 duration-300 transition-all h-72 object-cover object-top"
              src="https://images.unsplash.com/photo-1598554747436-c9293d6a588f?q=80&w=500&auto=format&fit=crop"
              alt="image"
            />
            <p className="text-sm mt-2">White crew-Neck T-Shirt</p>
            <p className="text-xl">$ 29.00</p>
          </a>
          <a href="#" className="group w-56">
            <img
              className="rounded-lg w-full group-hover:shadow-xl hover:-translate-y-0.5 duration-300 transition-all h-72 object-cover object-right"
              src="https://images.unsplash.com/photo-1508427953056-b00b8d78ebf5?q=80&w=600&auto=format&fit=crop"
              alt="image"
            />
            <p className="text-sm mt-2">White crew-Neck T-Shirt</p>
            <p className="text-xl">$ 39.00</p>
          </a>
          <a href="#" className="group w-56">
            <img
              className="rounded-lg w-full group-hover:shadow-xl hover:-translate-y-0.5 duration-300 transition-all h-72 object-cover object-right"
              src="https://images.unsplash.com/photo-1608234807905-4466023792f5?q=80&w=735&auto=format&fit=crop"
              alt="image"
            />
            <p className="text-sm mt-2">White crew-Neck T-Shirt</p>
            <p className="text-xl">$ 29.00</p>
          </a>
          <a href="#" className="group w-56">
            <img
              className="rounded-lg w-full group-hover:shadow-xl hover:-translate-y-0.5 duration-300 transition-all h-72 object-cover object-right"
              src="https://images.unsplash.com/photo-1667243038099-b257ab263bfd?q=80&w=687&auto=format&fit=crop"
              alt="image"
            />
            <p className="text-sm mt-2">White crew-Neck T-Shirt</p>
            <p className="text-xl">$ 49.00</p>
          </a>
        </section>
      </div>
    </div>
  );
};

export default Products;
