// src/components/Team.tsx
import React from "react";

// Add team members' photos here
import dauletPhoto from "@/assets/team/Daulet.jpg";
import timurPhoto from "@/assets/team/Timur.jpg";
import abylPhoto from "@/assets/team/Abilmansur.jpg";
import ersainPhoto from "@/assets/team/Ersain.jpg";
import sungatPhoto from "@/assets/team/Sungat.jpg";

const teamMembers = [
  {
    name: "Шихиев Даулетяр",
    role: "Team Lead, Backend & AI Developer",
    quote: "CraftAI is an opportunity for every artisan to be seen in the digital world.",
    photo: dauletPhoto,
  },
  {
    name: "Қосай Тимур",
    role: "Full-Stack Developer",
    quote: "What matters most is that technology is simple and easy to use — then people trust it.",
    photo: timurPhoto,
  },
  {
    name: "Саргулов Әбілмансұр",
    role: "Project Manager & Researcher",
    quote: "Our mission is to connect technology and craft so artisans can earn fairly.",
    photo: abylPhoto,
  },
  {
    name: "Джанкилиш Ерсайын",
    role: "UI/UX Designer",
    quote: "Every button and color should help artisans feel confident.",
    photo: ersainPhoto,
  },
  {
    name: "Нұрлы Сұңғат",
    role: "Frontend Developer",
    quote: "My goal is to make CraftAI not just a website, but a tool for artisans' growth.",
    photo: sungatPhoto,
  },
];

const Team = () => {
  return (
    <div className="max-w-7xl mx-auto p-8 space-y-16">
      {/* Heading */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          Our Team
        </h1>
        <p className="text-gray-700 max-w-2xl mx-auto">
          A young team of developers and students from Kazakhstan behind CraftAI. Our goal is to make digital technologies accessible to artisans and small businesses.
        </p>
      </div>

      {/* Team cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {teamMembers.map((member, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
          >
            <img
              src={member.photo}
              alt={member.name}
              className="w-32 h-32 rounded-full object-cover mb-4"
            />
            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="text-sm text-gray-500 mb-2">{member.role}</p>
            <blockquote className="text-center italic text-gray-600">“{member.quote}”</blockquote>
          </div>
        ))}
      </div>

      {/* Project story */}
      <section className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 shadow-inner space-y-6">
        <h2 className="text-3xl font-bold text-center text-gray-800">The Story Behind CraftAI</h2>
        <p className="text-gray-700 max-w-3xl mx-auto text-center">
          CraftAI was born from the idea of digitizing the craft business in Kazakhstan. A team of young developers and students joined forces to create a platform where artisans can easily list their products for sale, get automatic descriptions and pricing recommendations, and promote their products on social media.
        </p>
        <p className="text-gray-700 max-w-3xl mx-auto text-center">
          Each team member contributed uniquely — from developing the backend and AI modules to designing the interface and user experience. The platform is built with a focus on simplicity, usability, and supporting craft businesses so every artisan can be seen and successfully sell their products online.
        </p>
      </section>
    </div>
  );
};

export default Team;
