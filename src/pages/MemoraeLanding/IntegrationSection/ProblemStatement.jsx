import { motion } from "framer-motion";


const ProblemStatement = () => {
  return (
    <div className="bg-linear-to-br from-gray-50 to-gray-100 min-h-screen relative overflow-hidden">
      {/* Decorative sticky notes */}
      <div className="absolute top-20 right-20 w-20 h-20 bg-blue-300 opacity-40 transform rotate-12 rounded-md animate-pulse-slow"></div>
      <div className="absolute top-40 left-40 w-16 h-16 bg-purple-300 opacity-30 transform -rotate-6 rounded-md animate-pulse-slow"></div>
      <div className="absolute bottom-40 right-1/4 w-24 h-24 bg-yellow-300 opacity-40 transform rotate-6 rounded-md animate-pulse-slow"></div>

      <div className="max-w-4xl mx-auto px-6 py-24">
        <motion.div 
          className="space-y-12 text-gray-800"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Paragraph 1 */}
          <p className="text-3xl md:text-4xl leading-relaxed font-medium">
            You normalized living with your head 🧠 about to explode. And you don't even notice anymore.
          </p>

          {/* Paragraph 2 */}
          <div className="space-y-2">
            <p className="text-3xl md:text-4xl leading-relaxed font-medium">
              There's always something pending. Something you forget. Something you should be doing right now
            </p>
            <p className="text-3xl md:text-4xl leading-relaxed font-medium border-b-4 border-purple-500 inline-block pb-1">
              ...but you don't know what.
            </p>
          </div>

          {/* Paragraph 3 */}
          <div className="space-y-2">
            <p className="text-3xl md:text-4xl leading-relaxed font-medium">
              You jot down 📝 things so you won't forget them. But you end up forgetting why you wrote ✍️ them. And you start again. Over and over. As if organization were the goal, not the{' '}
              <span className="relative">
                <span className="relative z-10">solution.</span>
                <span className="absolute bottom-0 left-0 w-full h-3 bg-pink-300 opacity-50 rounded-full -rotate-1"></span>
              </span>
            </p>
          </div>

          {/* Paragraph 4 - Faded with gradient */}
          <div className="space-y-2 text-gray-400">
            <p className="text-3xl md:text-4xl leading-relaxed font-medium">
              Until you decide to let go. And someone appears who doesn't complicate you, they just stay. 😊 And they give you back something you lost a long time ago:{' '}
              <span className="bg-gradient-to-r from-blue-300 to-pink-300 bg-clip-text text-transparent font-bold">
                peace of mind.
              </span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProblemStatement;
