import React from "react";
export default function Testimonials() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
       {/* Testimonials Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Tool of the year", text: "Without a doubt, it's the best tool I've subscribed to this year. Keep up the good work!", author: "Christopher Fox - Founder", color: "bg-slate-300" },
                { title: "Game-changer", text: "I have ADHD and this tool has completely changed my life. It's like having a second brain! 🧠", author: "Robbie Lockie - Founder", color: "bg-orange-300" },
                { title: "It's a lifesaver", text: "Thanks to Memorae! It's something that has changed my life and saved it. Yesterday I discovered the friend reminders feature and it was like: wooooooooooooooooow!", author: "Yukari Aotani - Violinist", color: "bg-pink-300" },
                { title: "A miracle!", text: "A marvel. Now my memory has a name, and it's called Memorae.", author: "Sergio Argüero - Financial advisor", color: "bg-blue-300" },
                { title: "The best invention of the century", text: "Since I started using it, it's impossible for me to forget anything. Imagine now that I can also make sure others don't forget! The best invention of the century for people who live life at 200 km/h.", author: "Santiago Nicolás - Student", color: "bg-teal-300" },
                { title: "The best thing that ever happened to me", text: "The best tool I've ever subscribed to. I haven't forgotten a task or a gift since. It's been one of the best investments of my life.", author: "Santiago Nicolás - Student", color: "bg-amber-300" }
              ].map((testimonial, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-6 h-6 fill-yellow-400" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                    <div className={`w-10 h-10 ${testimonial.color} rounded-full`}></div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{testimonial.title}</h3>
                  <p className="text-slate-600 mb-4">{testimonial.text}</p>
                  <p className="text-sm text-slate-500">{testimonial.author}</p>
                </div>
              ))}
            </div>
    
    </div>
  );
}
