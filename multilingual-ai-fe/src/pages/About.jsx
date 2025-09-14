import { motion } from "framer-motion";

export default function About() {
  // Animation variants for Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
      },
    },
  };

  const featureVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const iconVariants = {
    hover: {
      scale: 1.2,
      rotate: 10,
      transition: { type: "spring", stiffness: 300 },
    },
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <motion.div
        className="container mx-auto px-4 py-16"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.h1
          className="text-center text-4xl font-extrabold mb-4 text-gray-800"
          variants={itemVariants}
        >
          <motion.span
            className="inline-block"
            whileHover={{ y: -5, color: "#4F46E5" }}
          >
            ℹ️
          </motion.span>{" "}
          About Multilingual AI
        </motion.h1>
        <motion.p
          className="text-center text-lg text-gray-600 max-w-3xl mx-auto mb-12"
          variants={itemVariants}
        >
          Breaking down language barriers for seamless communication across
          diverse Indian languages. Our cutting-edge AI provides instant speech
          recognition and translation, connecting you in ways you never thought
          possible.
        </motion.p>

        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <p className="text-md text-gray-500 max-w-2xl mx-auto">
            Our goal is to empower individuals and businesses to communicate
            effortlessly, regardless of the language they speak. We aim to
            bridge the gap between Kannada, Telugu, Tamil, Malayalam, and Hindi
            speakers through state-of-the-art technology, fostering
            understanding and collaboration.
          </p>
        </motion.div>

        <motion.div className="mb-16" variants={containerVariants}>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            What We Offer
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md text-center"
              variants={featureVariants}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 10px 20px rgba(0,0,0,0.1)",
              }}
            >
              <motion.div
                className="text-4xl mb-4 text-indigo-600"
                variants={iconVariants}
                whileHover="hover"
              >
                🎤
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">
                Live Voice Recognition
              </h3>
              <p className="text-gray-600">
                Speak directly into your microphone and watch as your words are
                transcribed and translated in real-time.
              </p>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md text-center"
              variants={featureVariants}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 10px 20px rgba(0,0,0,0.1)",
              }}
            >
              <motion.div
                className="text-4xl mb-4 text-indigo-600"
                variants={iconVariants}
                whileHover="hover"
              >
                📹
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">Live Webcam Input</h3>
              <p className="text-gray-600">
                Utilize your webcam for a more interactive translation
                experience, perfect for live conversations.
              </p>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md text-center"
              variants={featureVariants}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 10px 20px rgba(0,0,0,0.1)",
              }}
            >
              <motion.div
                className="text-4xl mb-4 text-indigo-600"
                variants={iconVariants}
                whileHover="hover"
              >
                📤
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">File Uploads</h3>
              <p className="text-gray-600">
                Easily upload your pre-recorded audio and video files for
                accurate translation.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            How It Works
          </h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <div className="text-center">
              <div className="bg-indigo-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold">Provide Input</h3>
              <p className="text-gray-600">
                Choose your preferred method: text, voice, webcam, or file
                upload.
              </p>
            </div>
            <div className="text-gray-400 text-2xl hidden md:block">➡️</div>
            <div className="text-center">
              <div className="bg-indigo-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold">Select Language</h3>
              <p className="text-gray-600">
                Pick your desired output language from our supported list.
              </p>
            </div>
            <div className="text-gray-400 text-2xl hidden md:block">➡️</div>
            <div className="text-center">
              <div className="bg-indigo-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold">Get Instant Translation</h3>
              <p className="text-gray-600">
                Receive your translated text output instantly.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
