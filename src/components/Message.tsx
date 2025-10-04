import React from 'react';
import { motion } from 'framer-motion';

const Message = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center mb-0 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-xl text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Dear Madam Ji,
        </h1>
        <p className="text-xl text-gray-700 leading-relaxed mb-6">
          Happy Birthday, meri pyaari Dhyana! 🥳❤️ 
          Aaj ka din sirf tumhara hai, aur main chahta hoon ki tum hamesha khush raho. 
          Tum meri zindagi ka sabse special hissa ho, 
          aur tumhari muskaan meri duniya ko bright kar deti hai 😘.
           Meri taraf se tumhe endless pyaar, hugs aur smiles… aaj aur hamesha ❤️✨. 
           Happy Birthday, meri jaan! 🎂💖
        </p>
        <p className="text-lg text-pink-600 font-semibold">
          and on your special day, i wish you the happiest birthday
        </p>
      </motion.div>
    </div>
  );
};

export default Message;