import { motion } from 'framer-motion';

function About() {
  return (
    <motion.section
      className="max-w-2xl mx-auto my-16 p-8 bg-white rounded-xl shadow-lg"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-3xl font-bold mb-4 text-blue-700">About</h2>
      <p className="text-lg text-gray-700">
        This is the About page. Our organization is dedicated to supporting your mental health journey with resources, counseling, and a caring community.
      </p>
    </motion.section>
  );
}

export default About;