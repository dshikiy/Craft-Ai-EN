import React from "react";
import { motion } from "framer-motion";

const posts = [
  {
    title: "How AI Helps Artisans Sell More",
    date: "October 10, 2025",
    preview:
      "CraftAI uses artificial intelligence to automatically create product descriptions, suggest prices, and promote artisans' work.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Digitalizing Crafts in Kazakhstan",
    date: "October 2, 2025",
    preview:
      "We believe technology should assist, not replace people. Learn how CraftAI helps artisans go online without hassle.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Building CraftAI: The Team Story",
    date: "September 20, 2025",
    preview:
      "Five students from Kazakhstan joined forces to build a platform that helps artisans earn in the digital age.",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
  },
];

const Blog = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-10">
      <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        CraftAI Blog
      </h1>
      <p className="text-center text-gray-700 max-w-2xl mx-auto">
        Read stories, ideas and tips from our team — about technology, craftsmanship, and the future of digital entrepreneurship.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
        {posts.map((post, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <p className="text-sm text-gray-500 mb-1">{post.date}</p>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{post.title}</h3>
              <p className="text-gray-700 text-sm mb-4">{post.preview}</p>
              <button className="text-primary font-medium hover:underline">
                Read more →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Blog;