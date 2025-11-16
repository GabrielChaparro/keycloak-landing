"use client";

import { motion } from "framer-motion";

export default function Page() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* HEADER */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-6xl mx-auto px-6 py-8"
      >
        <nav className="flex items-center justify-between">
          <div className="text-xl font-semibold tracking-tight">
            Keycloak Ready Kit
          </div>
          <button className="px-4 py-2 rounded-xl border border-neutral-300 text-sm hover:bg-neutral-100 transition">
            Contact
          </button>
        </nav>
      </motion.header>

      {/* MAIN */}
      <main className="max-w-6xl mx-auto px-6 pb-16">
        {/* HERO */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pt-8 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Authentication without the overhead.
          </h1>
          <p className="text-neutral-600 max-w-xl mx-auto text-base md:text-lg mb-8">
            A production-ready Keycloak wrapper that accelerates integration and
            simplifies identity management. Built for startups, teams, and
            developers who want secure auth running in minutes.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 rounded-xl bg-black text-white text-sm font-medium hover:bg-neutral-800 transition"
            >
              Get Started
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 rounded-xl border border-neutral-300 text-sm font-medium hover:bg-neutral-100 transition"
            >
              View Demo
            </motion.button>
          </div>

          <p className="text-xs text-neutral-500 mt-4">
            Self-hosted. You keep full control over your infrastructure.
          </p>
        </motion.section>

        {/* FEATURES */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="grid md:grid-cols-3 gap-6 mt-16"
        >
          {[
            {
              title: "Fast deployment",
              desc: "Install and run a secure Keycloak setup in minutes using opinionated defaults.",
            },
            {
              title: "Developer-friendly",
              desc: "A streamlined wrapper that reduces complexity and makes Keycloak easier to integrate.",
            },
            {
              title: "Self-hosted",
              desc: "Your infra, your rules. Full control over your authentication layer and data.",
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4 }}
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm hover:shadow-md transition text-left"
            >
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.section>

        {/* CODE SNIPPET */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-20 text-left"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight">
            Quick Integration Example
          </h2>
          <p className="text-neutral-600 text-sm mb-4 max-w-2xl">
            A minimal example showing how to initialize and use your authentication
            wrapper inside an application. Adapt the import and options to match
            your real package.
          </p>

          <pre className="bg-neutral-900 text-neutral-100 p-5 rounded-xl text-sm overflow-x-auto shadow-lg border border-neutral-800 mb-4">
{`// Install the package
npm install @keycloak-ready-kit/core

// Import and initialize
import { createAuth } from "@keycloak-ready-kit/core";

const auth = createAuth({
  baseUrl: "https://your-keycloak-domain/auth",
  realm: "my-realm",
  clientId: "my-client",
});

// Validate user session
const session = await auth.validate(request);

if (!session) {
  return Response.redirect(auth.loginUrl());
}

// Access user info
console.log(session.user);`}
          </pre>

          <p className="text-xs text-neutral-500">
            This is just an example. Replace the package name and options with your
            actual wrapper configuration.
          </p>
        </motion.section>

        {/* Pricing */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          className="mt-20"
        >
          <motion.h2
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-2xl md:text-3xl font-bold mb-6 tracking-tight"
          >
            Pricing
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.02 }}
              className="p-6 md:p-8 rounded-2xl bg-white border border-neutral-200 shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-lg md:text-xl font-semibold mb-2">
                Individual License
              </h3>
              <p className="text-neutral-600 mb-4 text-sm leading-relaxed">
                For solo developers or small projects needing a reliable Keycloak
                base.
              </p>
              <p className="text-3xl font-bold mb-5">
                $49{" "}
                <span className="text-sm font-normal text-neutral-500">
                  one-time
                </span>
              </p>
              <ul className="text-sm text-neutral-700 space-y-1 mb-6">
                <li>• Access to the private repo</li>
                <li>• Production-ready wrapper</li>
                <li>• Example implementation</li>
                <li>• Updates for 3 months</li>
              </ul>
              <button className="w-full px-4 py-3 rounded-xl bg-black text-white text-sm font-medium hover:bg-neutral-800 transition">
                Buy License
              </button>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.02 }}
              className="p-6 md:p-8 rounded-2xl bg-white border border-neutral-200 shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-lg md:text-xl font-semibold mb-2">
                Support & Consulting
              </h3>
              <p className="text-neutral-600 mb-4 text-sm leading-relaxed">
                For teams who need guidance integrating or customizing Keycloak.
              </p>
              <p className="text-3xl font-bold mb-5">
                From $19{" "}
                <span className="text-sm font-normal text-neutral-500">
                  per month / hour
                </span>
              </p>
              <ul className="text-sm text-neutral-700 space-y-1 mb-6">
                <li>• Email support</li>
                <li>• Integration assistance</li>
                <li>• Advanced Keycloak configuration</li>
                <li>• Security & flow guidance</li>
              </ul>
              <button className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm font-medium hover:bg-neutral-100 transition">
                Contact
              </button>
            </motion.div>
          </div>
        </motion.section>
      </main>

      {/* FOOTER */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="max-w-6xl mx-auto px-6 py-8 text-xs md:text-sm text-neutral-500 border-t border-neutral-200"
      >
        Built by an independent developer — Keycloak Ready Kit
      </motion.footer>
    </div>
  );
}
