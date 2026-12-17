import React from "react";

function WhyUs() {
  return (
    <section className="bg-gray-800 text-white px-6 py-14 md:px-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold">
          Why Shop With <span className="text-emerald-500">Us</span>
        </h2>

        <p className="text-gray-300 mt-4 text-lg">
          A better shopping experience, from browsing to delivery.
        </p>
      </div>

      <div className="flex flex-row gap-50 items-center justify-center">
        <div className="flex flex-col items-center text-center gap-3">
          <p className="text-emerald-500 text-4xl">🚚</p>
          <h3 className="text-xl font-semibold">Fast Delivery</h3>
          <p className="text-gray-300">Delivery right to your doorstep.</p>
        </div>

        <div className="flex flex-col items-center text-center gap-3">
          <p className="text-emerald-500 text-4xl">🛡</p>
          <h3 className="text-xl font-semibold">Secure Checkout</h3>
          <p className="text-gray-300">Safe payment experience.</p>
        </div>

        <div className="flex flex-col items-center text-center gap-3">
          <p className="text-emerald-500 text-4xl">↻</p>
          <h3 className="text-xl font-semibold">Easy Returns</h3>
          <p className="text-gray-300">Simple return process.</p>
        </div>

        <div className="flex flex-col items-center text-center gap-3">
          <p className="text-emerald-500 text-4xl">🎧</p>
          <h3 className="text-xl font-semibold">Customer Support</h3>
          <p className="text-gray-300">We're here to help.</p>
        </div>
      </div>
    </section>
  );
}

export default WhyUs;
