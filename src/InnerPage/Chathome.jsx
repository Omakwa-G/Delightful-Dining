import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react"; // for clean icons
const HomePage = () => {
   const whyUs = [
    { title: "Quality Ingredients", desc: "We source only the freshest, locally grown ingredients.", icon: <CheckCircle className="w-6 h-6 text-[#F8D88A]" /> },
    { title: "Exquisite Recipes", desc: "Our chefs craft dishes with passion and creativity.", icon: <CheckCircle className="w-6 h-6 text-[#F8D88A]" /> },
    { title: "Exceptional Service", desc: "We pride ourselves on warm, attentive customer care.", icon: <CheckCircle className="w-6 h-6 text-[#F8D88A]" /> },
    { title: "Inviting Ambience", desc: "A dining atmosphere that feels elegant and relaxing.", icon: <CheckCircle className="w-6 h-6 text-[#F8D88A]" /> },
  ];

  return (
    <div className="font-sans text-gray-800">

 
      {/* Why Dine With Us */}
      <section id="why" className="bg-white py-24 px-6 ">
        <div className="max-w-6xl mx-auto text-center">
        
          <h2
            data-aos="fade-down" 
  data-aos-delay="1000"
  data-aos-easing="linear"
  data-aos-duration='500'
   className="text-3xl font-bold text-gray-900">Why Dine With Us</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Every meal is an experience. Here’s what makes us your best dining choice.
          </p>
          <div className="grid md:grid-cols-4 gap-8 mt-12">
            {whyUs.map((item, i) => (
              <motion.div
                key={i}
                className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="flex justify-center">{item.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mt-4">{item.title}</h3>
                <p className="text-gray-600 text-sm mt-2">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


{/* Testimonials Section */}
<section className="py-20 bg-white px-4 md:px-20">
  <h2
   className="text-4xl font-bold text-center mb-14 text-gray-800">Diners Speak</h2>
  <div className="grid md:grid-cols-3 gap-10">
    {/* Testimonial 1 */}
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 transition-transform hover:scale-[1.02] duration-300">
      <div className="flex items-center gap-4 mb-5">
        <img
          src="https://randomuser.me/api/portraits/women/68.jpg"
          alt="Hailey O."
          className="w-14 h-14 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-lg text-gray-800">Hailey O.</p>
          <p className="text-yellow-500 text-sm">★★★★★</p>
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed italic">
        "Absolutely delicious! I order weekly now. The meals are always fresh, beautifully packaged, and leave me wanting more!"
      </p>
    </div>

    {/* Testimonial 2 */}
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 transition-transform hover:scale-[1.02] duration-300">
      <div className="flex items-center gap-4 mb-5">
        <img
          src="https://randomuser.me/api/portraits/men/75.jpg"
          alt="Mark T."
          className="w-14 h-14 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-lg text-gray-800">Mark T.</p>
          <p className="text-yellow-500 text-sm">★★★★★</p>
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed italic">
        "Fast delivery and unbelievably tasty food. This is my go-to place now—affordable and luxurious all at once."
      </p>
    </div>

    {/* Testimonial 3 */}
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 transition-transform hover:scale-[1.02] duration-300">
      <div className="flex items-center gap-4 mb-5">
        <img
          src="https://randomuser.me/api/portraits/women/45.jpg"
          alt="Ada N."
          className="w-14 h-14 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-lg text-gray-800">Ada N.</p>
          <p className="text-yellow-500 text-sm">★★★★☆</p>
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed italic">
        "Perfect for family dinners. My kids especially love the breakfast love cakes. Thank you for making every meal feel special!"
      </p>
    </div>
  </div>
</section>


{/* Order Section */}
<section className="py-16 bg-white text-center">
  <h2 className="text-3xl font-bold mb-4 text-gray-800"
  >Indulge in Gourmet Delights</h2>
  <p className="mb-6 text-gray-600">Place your order now and experience culinary perfection delivered straight to you.</p>
  <Link
    to="/order"
    className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-full shadow-lg transition duration-300"
  >
    Order Now
  </Link>
</section>

</div>
  );
};

export default HomePage;
