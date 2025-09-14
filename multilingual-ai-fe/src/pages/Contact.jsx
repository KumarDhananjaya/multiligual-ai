import { motion } from "framer-motion";
import {
  UserIcon,
  EnvelopeIcon,
  ChatBubbleBottomCenterTextIcon,
} from "@heroicons/react/24/outline";

export default function Contact() {
  // Animation variants for the container to orchestrate children animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Stagger the animation of children
        delayChildren: 0.3,
      },
    },
  };

  // Animation variants for individual items
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  // Animation for the social icons on hover
  const iconHoverVariants = {
    hover: {
      scale: 1.2,
      rotate: 10,
      transition: { type: "spring", stiffness: 300 },
    },
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header Section */}
        <motion.div className="text-center" variants={itemVariants}>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            <span className="text-indigo-600">📧 Get in Touch</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
            Have questions, feedback, or suggestions? We'd love to hear from
            you. Fill out the form below, and we'll get back to you as soon as
            possible.
          </p>
        </motion.div>

        {/* Main Content: Form and Info */}
        <motion.div className="mt-12 grid grid-cols-1 md:grid-cols-2 md:gap-x-12">
          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Send us a Message
            </h2>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              {/* Name Field */}
              <div className="relative">
                <label htmlFor="name" className="sr-only">
                  Name
                </label>
                <UserIcon className="pointer-events-none w-6 h-6 absolute top-1/2 transform -translate-y-1/2 left-3 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="block w-full rounded-md border-gray-300 py-3 pl-12 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  placeholder="Your Name"
                />
              </div>

              {/* Email Field */}
              <div className="relative">
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <EnvelopeIcon className="pointer-events-none w-6 h-6 absolute top-1/2 transform -translate-y-1/2 left-3 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="block w-full rounded-md border-gray-300 py-3 pl-12 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  placeholder="Your Email"
                />
              </div>

              {/* Message Field */}
              <div className="relative">
                <label htmlFor="message" className="sr-only">
                  Message
                </label>
                <ChatBubbleBottomCenterTextIcon className="pointer-events-none w-6 h-6 absolute top-5 left-3 text-gray-400" />
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  className="block w-full rounded-md border-gray-300 py-3 pl-12 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  placeholder="Your Message"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Send Message
                </motion.button>
              </div>
            </form>
          </motion.div>

          {/* Contact Information & Socials */}
          <motion.div variants={itemVariants} className="mt-10 md:mt-0">
            <div className="bg-white p-8 rounded-2xl shadow-lg h-full flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Contact Information
                </h2>
                <div className="space-y-4 text-gray-600">
                  <p className="flex items-center">
                    <EnvelopeIcon className="h-6 w-6 mr-3 text-indigo-500" />
                    <span>support@multilingualai.com</span>
                  </p>
                  <p className="flex items-center">
                    <svg
                      className="h-6 w-6 mr-3 text-indigo-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span>Bangalore, India</span>
                  </p>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-700">
                  Follow Us
                </h3>
                <div className="flex space-x-4 mt-4">
                  <motion.a
                    href="#"
                    variants={iconHoverVariants}
                    whileHover="hover"
                    className="text-gray-400 hover:text-indigo-600"
                  >
                    <span className="sr-only">Twitter</span>
                    <svg
                      className="h-8 w-8"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                    </svg>
                  </motion.a>
                  <motion.a
                    href="#"
                    variants={iconHoverVariants}
                    whileHover="hover"
                    className="text-gray-400 hover:text-indigo-600"
                  >
                    <span className="sr-only">LinkedIn</span>
                    <svg
                      className="h-8 w-8"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </motion.a>
                  <motion.a
                    href="#"
                    variants={iconHoverVariants}
                    whileHover="hover"
                    className="text-gray-400 hover:text-indigo-600"
                  >
                    <span className="sr-only">GitHub</span>
                    <svg
                      className="h-8 w-8"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.165 6.839 9.489.5.092.682-.218.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.942.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .266.18.577.688.48A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
