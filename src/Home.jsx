import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, Smile, Leaf, Heart, Users, Calendar, MessageCircle } from 'lucide-react';

// Sample testimonials, benefits, and blogs
const testimonials = [
  {
    name: 'Aarav Sharma',
    role: 'Student',
    quote: 'Maanshanti helped me deal with anxiety and gave me hope when I needed it the most.',
    image: '/aarav.png',
  },
  {
    name: 'Priya Desai',
    role: 'Working Professional',
    quote: 'The therapists are incredibly understanding. I felt seen and heard.',
    image: '/priya.png',
  },
  {
    name: 'Dr. Rakesh Verma',
    role: 'Doctor',
    quote: 'A great initiative for mental wellness. The personalized care is outstanding.',
    image: '/rak.png',
  },
];

const benefits = [
  { icon: <Smile size={32} />, label: 'Find Joy', desc: 'Rediscover happiness and positivity in your daily life.' },
  { icon: <Leaf size={32} />, label: 'Inner Peace', desc: 'Learn mindfulness and meditation for calmness.' },
  { icon: <Heart size={32} />, label: 'Emotional Balance', desc: 'Build resilience and emotional strength.' },
];

const blogs = [
  { title: '5 Signs You Should See a Therapist', snippet: 'Mental health is just as important as physical health...', link: '#' },
  { title: 'Mindfulness for Everyday Life', snippet: 'Learn how to practice mindfulness and reduce stress...', link: '#' },
  { title: 'How Therapy Can Change Your Life', snippet: 'Explore the transformational power of therapy...', link: '#' },
];

export default function Home() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="bg-gradient-to-br from-purple-50 via-green-50 to-pink-50 text-gray-800 min-h-screen">
      

      {/* Hero Section */}
      <section className="min-h-[70vh] flex flex-col-reverse lg:flex-row items-center justify-center px-8 py-16 gap-10">
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="max-w-xl">
          <h1 className="text-5xl font-bold text-purple-800 mb-4">Mental Health is Wealth</h1>
          <p className="text-lg text-gray-700 mb-6">
            Prioritize your mental wellbeing with Maanshanti — where healing begins. 
            Our expert therapists and supportive community help you overcome stress, anxiety, and depression.
          </p>
          <ul className="mb-6 space-y-2 text-gray-600">
            <li className="flex items-center gap-2"><Users size={20} className="text-green-600" /> 1000+ Happy Clients</li>
            <li className="flex items-center gap-2"><Calendar size={20} className="text-purple-600" /> 24/7 Online Support</li>
            <li className="flex items-center gap-2"><MessageCircle size={20} className="text-pink-600" /> Confidential Counseling</li>
          </ul>
          <div className="flex gap-4">
            <Link to="/questionnaire" className="bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-800 inline-flex items-center gap-2 transition">Take Free Assessment <ArrowRight size={20} /></Link>
            <Link to="/about" className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition">Learn More</Link>
          </div>
        </motion.div>
        <motion.div
          className="w-full max-w-md flex flex-col gap-4"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <video
            src="/16920646_5808842.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="rounded-3xl shadow-xl w-full h-56 md:h-80 object-cover"
          />
        </motion.div>
      </section>

      {/* How we can help */}
      <section className="min-h-[60vh] bg-green-50 flex flex-col lg:flex-row items-center justify-center px-8 py-20 gap-10">
        <video
          src="/hero2.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="rounded-3xl shadow-xl w-full h-56 md:h-80 object-cover"
        />
        <motion.div className="max-w-xl" initial={{ x: 50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }}>
          <h2 className="text-4xl font-bold text-green-800 mb-4">How We Can Help You</h2>
          <ul className="list-disc pl-5 text-gray-700 text-lg space-y-2 mb-4">
            <li>Personalized therapy and counseling sessions</li>
            <li>Guided meditation and mindfulness programs</li>
            <li>Support groups and workshops</li>
            <li>Self-help resources and expert articles</li>
          </ul>
          <p className="text-gray-700 text-lg">
            We’re here to support every step of your mental health journey. Our team is dedicated to helping you find balance, peace, and happiness.
          </p>
        </motion.div>
      </section>

      {/* Growth Section */}
      <section className="py-20 bg-white">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-purple-800">We Help You Grow</h2>
          <p className="text-gray-600 mt-2">
            Hover or tap the cards to learn how we guide your mental wellness journey.
          </p>
        </div>

        <div className="flex justify-center gap-6 flex-wrap">
          {[
            {
              text: "Self-Awareness",
              img: "/slaw.png",
              desc: "Understanding yourself is the first step to healing.",
            },
            {
              text: "Resilience",
              img: "/reli.png",
              desc: "Build strength to bounce back from life’s challenges.",
            },
            {
              text: "Confidence",
              img: "/conf.png",
              desc: "Feel empowered in your decisions and relationships.",
            },
          ].map((item, i) => (
            <div key={i} className="w-64 h-72 [perspective:1000px]">
              <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] hover:[transform:rotateY(180deg)]">
                {/* Front */}
                <div className="absolute w-full h-full bg-purple-100 rounded-xl shadow-md flex items-center justify-center text-xl font-semibold [backface-visibility:hidden]">
                  {item.text}
                </div>

                {/* Back */}
                <div className="absolute w-full h-full bg-green-100 rounded-xl shadow-md flex flex-col items-center justify-center p-4 text-center transform rotate-y-180 [backface-visibility:hidden]">
                  <img
                    src={item.img}
                    alt={item.text}
                    className="w-48 h-48 object-cover mb-3"
                  />
                  <span className="text-gray-700 text-sm">{item.desc}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What we offer */}
      <section className="py-20 bg-green-50 text-center">
        <h2 className="text-4xl font-bold text-green-800 mb-10">What We Offer</h2>
        <div className="flex justify-center gap-12 flex-wrap">
          {benefits.map((item, idx) => (
            <motion.div key={idx} className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center w-60" whileHover={{ scale: 1.05 }}>
              <div className="text-purple-700 mb-2">{item.icon}</div>
              <div className="text-lg font-medium text-gray-700 mb-2">{item.label}</div>
              <div className="text-sm text-gray-500">{item.desc}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-purple-100 via-green-100 to-pink-100 text-center">
        <h2 className="text-3xl font-bold text-purple-800 mb-4">Ready to Start Your Healing Journey?</h2>
        <p className="text-lg text-gray-700 mb-8">Take our free assessment or connect with a therapist today. Your mental wellness matters!</p>
        <Link to="/questionnaire" className="bg-purple-700 text-white px-8 py-4 rounded-full font-bold hover:bg-purple-800 transition text-xl">
          Begin Now
        </Link>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <h2 className="text-4xl font-bold text-center text-purple-800 mb-12">What Our Clients Say</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-purple-50 p-6 rounded-xl shadow-md text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <img src={testimonial.image} alt={testimonial.name} className="w-20 h-20 mx-auto rounded-full object-cover mb-4" />
              <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
              <h4 className="text-lg font-semibold text-purple-700">{testimonial.name}</h4>
              <span className="text-sm text-gray-500">{testimonial.role}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section className="bg-green-100 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-green-900 mb-12">Latest Blog Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((blog, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold text-purple-800 mb-2">{blog.title}</h3>
                <p className="text-gray-600 mb-4">{blog.snippet}</p>
                <Link to={blog.link} className="text-green-700 hover:underline">Read More</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

     
    </div>
  );
}
