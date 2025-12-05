import React from "react";

const Privacy = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-8">
      <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        Privacy Policy
      </h1>

      <p className="text-gray-700 text-center max-w-2xl mx-auto">
        At <span className="font-semibold text-primary">CraftAI</span>, we value your privacy and are committed to protecting the personal data of all users of our platform.
      </p>

      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold mb-2">1. What data we collect</h2>
          <p className="text-gray-600">
            We may collect the following types of data:
          </p>
          <ul className="list-disc list-inside text-gray-600 mt-2">
            <li>Name, email address, and profile photo</li>
            <li>Uploaded product images and descriptions</li>
            <li>Platform usage information (logs, actions, clicks)</li>
            <li>Cookies to improve user experience</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">2. How we use your data</h2>
          <p className="text-gray-600">
            Collected data is used to improve the platform and provide personalized services:
          </p>
          <ul className="list-disc list-inside text-gray-600 mt-2">
            <li>Analyze and improve service quality</li>
            <li>Personalize product recommendations</li>
            <li>Ensure account security</li>
            <li>Send notifications and updates (with user consent)</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">3. Data security</h2>
          <p className="text-gray-600">
            We use modern encryption methods and secure data storage.
            Access to information is restricted and provided only to authorized members of the CraftAI team.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">4. Sharing with third parties</h2>
          <p className="text-gray-600">
            We do not share your data with third parties except as required by law or necessary for the platform's operation (for example, payment services).
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">5. Your rights</h2>
          <p className="text-gray-600">
            You can request deletion or modification of your data, and opt out of newsletters and notifications at any time.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">6. Contact</h2>
          <p className="text-gray-600">
            If you have questions about privacy or data protection —
            contact us via Telegram: {" "}
            <a
              href="https://t.me/+DGseWfkwcN9jMmYy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
            >
              @CraftAI_support
            </a>
          </p>
        </div>
      </section>

      <p className="text-center text-sm text-gray-500 mt-8">
        © {new Date().getFullYear()} CraftAI. All rights reserved.
      </p>
    </div>
  );
};

export default Privacy;