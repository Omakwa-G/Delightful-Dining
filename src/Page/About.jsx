import React from "react";
import culinary from "../assets/culinary.jpg";
import journey from "../assets/journey.jpg";
import perfection from "../assets/perfection.jpg";
import fresh from "../assets/fresh.jpg";
import exceptional from "../assets/exceptional.jpg";

const AboutPage = () => {
  return (
    <div className="font-sans text-gray-800 bg-white">
      {/* Introduction Section */}
      <section className="py-24 px-3 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-6">
          Discover Our Story
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          At Delightful Dining, we blend culinary artistry with fresh, locally sourced ingredients to create dishes that not only satisfy your taste buds but also inspire joy in every bite. Our commitment to excellence goes beyond just food – we aim to create memorable dining experiences that leave a lasting impression.
        </p>
      </section>

      {/* Our Values */}
      <section className="py-1">
        <div className="text-center mb-12">
          <h2 className="text-3xl px-3 font-extrabold text-gray-800">Our Values</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto px-3">
            We believe in serving more than just meals. We serve an experience. Here are the values that define who we are:
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {/* Value 1 */}
          <div className="w-80 p-8 bg-white shadow-lg rounded-lg text-center">
            <img
              src={fresh}
              alt="Fresh Ingredients"
              className="w-full h-56 object-cover rounded-lg mb-6"
            />
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Fresh Ingredients</h3>
            <p className="text-gray-600 text-base">
              Our dishes are made with fresh, organic ingredients sourced directly from local farms. This ensures the highest quality in every bite.
            </p>
          </div>
          {/* Value 2 */}
          <div className="w-80 p-8 bg-white shadow-lg rounded-lg text-center">
            <img
              src={perfection}
              alt="Passion for Perfection"
              className="w-full h-56 object-cover rounded-lg mb-6"
            />
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Passion for Perfection</h3>
            <p className="text-gray-600 text-base">
              Every dish we serve is crafted with precision and passion. Our chefs are dedicated to bringing perfection to the table every time.
            </p>
          </div>
          {/* Value 3 */}
          <div className="w-80 p-8 bg-white shadow-lg rounded-lg text-center">
            <img
              src={exceptional}
              alt="Customer Experience"
              className="w-full h-56 object-cover rounded-lg mb-6"
            />
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Exceptional Service</h3>
            <p className="text-gray-600 text-base">
              Beyond great food, we provide exceptional service. Our team ensures that every guest enjoys a seamless dining experience.
            </p>
          </div>
        </div>
      </section>

      {/* Our History */}
      <section className="py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl  font-extrabold text-gray-800">Our History</h2>
          <p className="text-lg text-gray-600 max-w-3xl px-3 mx-auto">
            Born from a passion for food and hospitality, Delightful Dining was founded with the vision of combining quality ingredients with authentic recipes. Over the years, we've grown from a humble kitchen to a celebrated culinary destination.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-12">
          <div className="w-full md:w-1/2 p-8 bg-white rounded-lg shadow-lg text-center">
            <img
              src={journey}
              alt="Our Journey"
              className="w-full h-[18rem] object-cover rounded-lg mb-6"
            />
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Our Journey</h3>
            <p className="text-gray-600 text-base">
              From our humble beginnings to becoming a favorite of many, we’ve stayed true to our commitment to quality and hospitality, creating an environment where food lovers gather to enjoy great meals.
            </p>
          </div>
          <div className="w-full md:w-1/2 p-8 bg-white rounded-lg shadow-lg text-center">
            <img
              src={culinary}
              alt="Culinary Excellence"
              className="w-full h-[18rem] object-cover rounded-lg mb-6"
            />
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Culinary Excellence</h3>
            <p className="text-gray-600 text-base">
              We continually push the boundaries of flavor and innovation to deliver truly unique dining experiences. Our chefs’ commitment to excellence is the foundation of every dish served.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-800">Meet Our Team</h2>
          <p className="text-lg text-gray-600 px-3 max-w-2xl mx-auto">
            Our talented team of chefs, managers, and hospitality experts work together to create a dining experience that's second to none.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {/* Team Member 1 */}
          <div className="w-72 p-6 bg-white shadow-lg rounded-lg text-center">
            <img
              src="https://randomuser.me/api/portraits/men/46.jpg"
              alt="Chef John"
              className="w-32 h-32 rounded-full mx-auto mb-6"
            />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Chef John</h3>
            <p className="text-gray-600 text-base">Head Chef</p>
          </div>
          {/* Team Member 2 */}
          <div className="w-72 p-6 bg-white shadow-lg rounded-lg text-center">
            <img
              src="https://randomuser.me/api/portraits/women/8.jpg"
              alt="Maria"
              className="w-32 h-32 rounded-full mx-auto mb-6"
            />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Maria</h3>
            <p className="text-gray-600 text-base">Restaurant Manager</p>
          </div>
          {/* Team Member 3 */}
          <div className="w-72 p-6 bg-white shadow-lg rounded-lg text-center">
            <img
              src="https://randomuser.me/api/portraits/men/20.jpg"
              alt="David"
              className="w-32 h-32 rounded-full mx-auto mb-6"
            />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">David</h3>
            <p className="text-gray-600 text-base">Sous Chef</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
