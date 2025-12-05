import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

const Contacts = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background p-8">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            Contacts
          </h1>
          <p className="text-gray-700 text-lg">
            Get in touch for questions, suggestions, or collaboration.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Mail className="w-6 h-6 text-white" />, title: "Email", info: "support@craftai.com" },
            { icon: <Phone className="w-6 h-6 text-white" />, title: "Phone", info: "+7 777 123 45 67" },
            { icon: <MapPin className="w-6 h-6 text-white" />, title: "Address", info: "Almaty, Kazakhstan" },
          ].map((c, idx) => (
            <div key={idx} className="p-6 bg-gradient-to-r from-primary to-accent rounded-2xl shadow-lg flex flex-col items-center text-white hover:scale-105 transition-transform">
              <div className="mb-3">{c.icon}</div>
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="text-center">{c.info}</p>
            </div>
          ))}
        </div>

        {/* Contact form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl font-bold text-center">Send a Message</h2>
          <form className="space-y-4">
            <input type="text" placeholder="Your name" className="w-full p-3 border border-gray-300 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary transition"/>
            <input type="email" placeholder="Your email" className="w-full p-3 border border-gray-300 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary transition"/>
            <textarea placeholder="Message" className="w-full p-3 border border-gray-300 rounded-lg h-32 focus:border-primary focus:ring-1 focus:ring-primary transition"/>
            <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary">
              Send
            </Button>
          </form>
        </div>

        {/* Mini map (can be replaced with an interactive map) */}
        <div className="h-64 rounded-2xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11691.205470509506!2d51.1692!3d43.6512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f93f0f0f0f0f0f0%3A0xabcdef1234567890!2z0J_QvtC90YHQutC-0L3QsNC80LXQvdC40Y8g0KHRgtC-0YHRgtC40Y8!5e0!3m2!1sru!2skz!4v1700000000000!5m2!1sru!2skz((("
            className="w-full h-full"
            loading="lazy"
          />
        </div>

      </div>
    </div>
  );
};

export default Contacts;
