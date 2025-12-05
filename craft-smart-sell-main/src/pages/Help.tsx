// src/pages/Help.tsx
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

const helpItems = [
  {
    q: "How do I get started with CraftAI?",
    a:
      "Sign up, go to the Dashboard and upload a photo of your item. Our AI feature will suggest a description, category, and a recommended price.",
  },
  {
    q: "How much do the services cost?",
    a:
      "There is a free basic plan and paid tiers with additional features (market analysis, priority support, integrations). See the Pricing page.",
  },
  {
    q: "How should I upload photos?",
    a:
      "Use high-quality, well-lit photos without strong shadows. Multiple angles are better. The better the photo, the more accurate the AI's category and material detection.",
  },
  {
    q: "What if the AI gives an incorrect description?",
    a:
      "You can edit the description manually in the product card and save it. We continuously improve our models — please send examples to support.",
  },
];

const Help: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Normally here we'd call the API to send the message.
    // For now, just show a local confirmation.
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName("");
      setEmail("");
      setMessage("");
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* Header */}
        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Help & Privacy
          </h1>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Find answers to frequently asked questions and learn how we protect your data. If needed, contact us or join our Telegram channel.
          </p>
        </header>

        {/* Help / FAQ */}
        <section className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Help — Frequently Asked Questions</h2>

            <div className="space-y-4">
              {helpItems.map((it, idx) => (
                <details
                  key={idx}
                  className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
                >
                  <summary className="cursor-pointer list-none text-lg font-medium">
                    {it.q}
                  </summary>
                  <div className="mt-3 text-gray-700 whitespace-pre-line">
                    {it.a}
                  </div>
                </details>
              ))}
            </div>

            <div className="mt-4">
              <p className="text-sm text-gray-600">
                Didn't find an answer? Write to our Telegram channel or send a message using the form.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href="https://t.me/+DGseWfkwcN9jMmYy"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-white shadow hover:opacity-95 transition"
                >
                  <MessageSquare className="w-4 h-4" />
                  Telegram Channel
                </a>

                <Link
                  to="/contacts"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-gray-800 hover:bg-gray-50 transition"
                >
                  Contacts
                </Link>
              </div>
            </div>
          </div>

          {/* Contact card + form */}
          <aside className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold mb-3">Contact Us</h3>
              <p className="text-gray-600 mb-4">Phone and email for quick contact</p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <div className="text-sm text-gray-500">Phone</div>
                    <div className="font-medium">+7 706 667 49 93</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="font-medium">support@craftai.kz</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  <div>
                    <div className="text-sm text-gray-500">Telegram</div>
                    <a
                      href="https://t.me/+DGseWfkwcN9jMmYy"
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-primary hover:underline"
                    >
                      Our channel / support
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md space-y-4">
              <h3 className="text-lg font-semibold">Send a Message</h3>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full p-3 border rounded-lg focus:border-primary focus:ring-1 focus:ring-primary transition"
                required
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full p-3 border rounded-lg focus:border-primary focus:ring-1 focus:ring-primary transition"
                required
              />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message"
                className="w-full p-3 border rounded-lg h-28 focus:border-primary focus:ring-1 focus:ring-primary transition"
                required
              />

              <div className="flex items-center justify-between gap-4">
                <Button type="submit" className="inline-flex items-center gap-2">
                  Send
                </Button>
                {sent ? (
                  <div className="text-sm text-green-600">Message sent!</div>
                ) : (
                  <div className="text-sm text-gray-500">We'll reply within 24 hours</div>
                )}
              </div>
            </form>
          </aside>
        </section>

        {/* Privacy section */}
        <section className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8">
          <div className="max-w-4xl mx-auto space-y-4 text-center">
            <h2 className="text-2xl font-semibold">Privacy & Security</h2>
            <p className="text-gray-700">
              At CraftAI we take your data protection seriously. Below is a brief overview of our privacy policy.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <h3 className="font-medium mb-2">What we collect</h3>
                <p className="text-sm text-gray-600">
                  Email, name, uploaded product images, and in-app activity data.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm">
                <h3 className="font-medium mb-2">How we use it</h3>
                <p className="text-sm text-gray-600">
                  Data is used to operate the service: generate descriptions, store listings, analytics, and improve AI models.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm">
                <h3 className="font-medium mb-2">Your rights</h3>
                <p className="text-sm text-gray-600">
                  You can request data deletion, export, or correction. Contact support via email or Telegram.
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-4">
              The full privacy policy will be available on a separate page. By using the service you agree to its terms.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Help;