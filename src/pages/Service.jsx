import { motion } from 'framer-motion';

function Service() {
  return (
    <motion.section
      className="max-w-2xl mx-auto my-16 p-8 bg-white rounded-xl shadow-lg"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-3xl font-bold mb-4 text-violet-700">Our Services</h2>
      <ul className="text-lg text-gray-700 space-y-2">
        <li>Counseling Sessions</li>
        <li>Workshops & Events</li>
        <li>Online Resources</li>
        <li>Support Groups</li>
        <li>Personalized Therapy</li>
      </ul>
    </motion.section>
  );
}

export default Service;