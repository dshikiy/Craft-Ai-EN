// src/pages/About.tsx
import React from "react";
import heroImg from "../assets/hero-craftai.jpg";
import featureAI from "../assets/Craft-ai.png";
import featureMarketing from "../assets/feature-marketing.png";
import featurePricing from "../assets/feature-pricing.png";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const About = () => {
  return (
    <div className="space-y-32 px-4 py-12 max-w-7xl mx-auto">

      {/* Hero Section */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <img src={heroImg} alt="CraftAI Hero" className="w-full h-72 md:h-96 object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">About</h1>
          <p className="text-lg md:text-xl text-white/80 mt-2 max-w-2xl">
            CraftAI is a digital platform that supports farmers and small business owners using artificial intelligence.
          </p>
        </div>
      </div>

      {/* How CraftAI Works */}
      <section className="flex flex-col md:flex-row items-center gap-12">
        <img src={featureAI} alt="AI Feature" className="w-full md:w-1/2 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"/>
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-3xl font-bold text-gradient bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
            How CraftAI Works
          </h2>
          <ul className="list-decimal pl-5 space-y-3 text-lg text-gray-700">
            <li>Sign up on the platform</li>
            <li>Upload a product image and description</li>
            <li>AI suggests categories, prices, and marketing copy</li>
            <li>The product goes live with AI recommendations</li>
          </ul>
          <Button variant="hero" size="lg" className="mt-4">
            Get Started for Free <ArrowRight className="ml-2 h-5 w-5"/>
          </Button>
        </div>
      </section>

      {/* Benefits in gradient cards */}
      <section className="space-y-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Benefits of CraftAI</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Automated Descriptions & Pricing", text: "AI automatically generates product descriptions and pricing.", color: "from-purple-400 to-pink-500" },
            { title: "KZ/RU-Friendly Interface", text: "The platform is easy to use for small business owners.", color: "from-green-400 to-blue-500" },
            { title: "AI for Marketing", text: "Generate ad copy, keywords, and sales analytics.", color: "from-yellow-400 to-orange-500" },
            { title: "Sustainable Development", text: "Eco-friendly products and opportunities for women and youth.", color: "from-red-400 to-pink-600" },
          ].map((item, idx) => (
            <div key={idx} className={`p-6 rounded-2xl shadow-lg bg-gradient-to-r ${item.color} text-white hover:scale-105 transition-transform duration-300`}>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Target audience with icons */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-gray-800 text-center">Target Audience</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {[
            { icon: "🛍️", label: "Farmers and small business owners" },
            { icon: "🎓", label: "Young entrepreneurs and students" },
            { icon: "🎨", label: "Designers and creative makers" },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center p-6 bg-white rounded-xl shadow-md w-64 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-3">{item.icon}</div>
              <p className="text-center font-medium text-gray-700">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Business model with icons */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-gray-800 text-center">Business Model</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: "💰", title: "Sales Commission", text: "The platform takes a percentage from each successful sale." },
            { icon: "⭐", title: "Premium Subscription", text: "Advanced features for professionals and companies." },
            { icon: "📢", title: "Platform Advertising", text: "Promote your products within the platform." },
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-2xl shadow-lg bg-white hover:shadow-xl transition-shadow text-center">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
              <p className="text-gray-700">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="space-y-4 text-center">
        <h2 className="text-3xl font-bold text-gray-800">Our Team</h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          The CraftAI team consists of students and young developers working to make digital technologies accessible to small businesses.
        </p>
      </section>

      {/* Bottom CTA */}
      <section className="text-center pt-12">
        <h2 className="text-3xl font-bold mb-4">Start using CraftAI today</h2>
        <p className="text-gray-700 mb-6">Join us and automate your sales using artificial intelligence.</p>
        <Button variant="hero" size="lg">
          Get Started for Free <ArrowRight className="ml-2 h-5 w-5"/>
        </Button>
      </section>

    </div>
  );
};

export default About;
