import React from "react";

const AboutPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-3xl text-center">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">About Us</h1>
        <p className="text-gray-600 leading-relaxed mb-6">
          Welcome to <span className="font-semibold">Our Website</span>.  
          We are passionate developers and creators focused on building modern, 
          user-friendly, and scalable web applications.  
          Our mission is to deliver high-quality digital solutions that make life easier.  
        </p>

        <div className="grid md:grid-cols-2 gap-6 text-left">
          <div className="p-4 bg-gray-50 rounded-xl">
            <h2 className="text-xl font-semibold mb-2 text-gray-700">Our Vision</h2>
            <p className="text-gray-600 text-sm">
              To innovate and craft solutions that empower people and businesses in 
              the digital world.
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl">
            <h2 className="text-xl font-semibold mb-2 text-gray-700">Our Mission</h2>
            <p className="text-gray-600 text-sm">
              To create impactful, responsive, and accessible web applications 
              using modern technologies like React, Tailwind CSS, and Node.js.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-700">Technologies We Use</h3>
          <p className="text-gray-600 text-sm mt-2">
            React • Tailwind CSS • Node.js • Express • MongoDB • MySQL • Java
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
