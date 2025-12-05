// src/pages/FAQ.tsx
import React from "react";

const faqs = [
  {
    question: "What is CraftAI?",
    answer: "CraftAI is an online platform where artisans can sell their creations with the help of artificial intelligence. Simply upload a photo — the AI will generate a description, price, and tags.",
  },
  {
    question: "How does CraftAI work?",
    answer: "1. Sign up on the platform.\n2. Upload a product photo.\n3. AI analyzes the image and description.\n4. It suggests an optimal price, tags, and a ready marketing post.\n5. The product is published and ready to sell.",
  },
  {
    question: "Why use artificial intelligence?",
    answer: "Because artisans often find it difficult to write descriptions, set prices, and promote products. AI automates these tasks, saving time and helping increase sales.",
  },
  {
    question: "Who is CraftAI for?",
    answer: "For artisans, craftsmen, artists, jewelry and apparel makers, and anyone who wants to sell online without the hassle.",
  },
  {
    question: "What makes CraftAI unique?",
    answer: "• Image analysis with AI\n• Automatic pricing\n• Description and social content generation\n• A simple sales ecosystem without intermediaries",
  },
  {
    question: "What are CraftAI's plans?",
    answer: "📈 After the MVP — integrations with Kaspi, Instagram and Etsy.\n📱 Mobile app for artisans in Kazakhstan and Central Asia.\n🤝 Partnerships with local coworking and educational centers.",
  },
];

const FAQ = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 space-y-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
        Frequently Asked Questions
      </h1>
      <p className="text-center text-gray-700 max-w-2xl mx-auto">
        This section contains the most popular questions about the CraftAI platform. Learn how the platform helps artisans and what features it provides.
      </p>

      <div className="grid gap-6">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border-l-4 border-gradient-to-r from-purple-500 to-pink-500"
          >
            <h2 className="text-xl font-semibold mb-2">{faq.question}</h2>
            <p className="text-gray-600 whitespace-pre-line">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
