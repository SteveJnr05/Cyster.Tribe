import React from "react";
import heroImage from "../assets/heroImage.jpg"; 
import Image from "../assets/image.png";

const LandingPage = () => {
  return (
 <div className="font-sans text-gray-800  ">
      {/* HERO SECTION */}
      <section className="relative min-h-[80vh] bg-gradient-to-b from-white via-sky-50 to-sky-100 animate-gradient overflow-hidden px-10 py-16 sm:px-10 md:px-16 lg:px-24 xl:px-48 flex flex-col-reverse md:flex-row items-center justify-center gap-12">
        <div className="md:w-1/2 text-center md:text-left animate-fade-in">
          <h1 className="text-5xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-4 text-purple-700">
            Empowering Women with{" "}
            <span className="text-purple-600">PCOS</span> to{" "}
            <span className="text-blue-600">Thrive, Not Just Survive</span>
          </h1>
          <p className="text-gray-600 mb-4 text-lg">
            We provide education, support, and resources for women managing
            PCOS, so they can reclaim control of their health, body, and
            confidence.
          </p>
          <div className="flex justify-center md:justify-start gap-6">
            <a
              href="https://wa.me/09024519294"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg shadow-lg transition transform hover:scale-105 inline-block"
            >
              Join Our Community
            </a>

            <a
              href="https://wa.me/09024519294"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-purple-600 text-purple-600 hover:bg-purple-100 px-6 py-3 rounded-lg transition transform hover:scale-105 inline-block"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center md:justify-end">

        <div className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl aspect-4/3 overflow-hidden rounded-3xl shadow-2xl">
          <img
            src={Image}
            alt="Women Empowerment"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="px-6 py-16 md:px-12 lg:px-24 text-center">
        <h2 className="text-3xl font-bold mb-4 text-purple-700">
          Our Story: <span className="text-purple-600">Why We Started</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-lg">
          We began this journey after seeing so many women struggle silently
          with PCOS — a condition often misunderstood or overlooked. Our goal is
          to build a space where women can find understanding, support, and
          empowerment to live fully.
        </p>
        <div className="max-w-2xl mx-auto rounded-xl overflow-hidden shadow-lg">
          <img
            src={heroImage}
            alt="Support Women"
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* MISSION SECTION */}
      <section id="mission" className="px-6 py-16 md:px-12 lg:px-24 bg-purple-100 text-center">
        <h2 className="text-3xl font-bold text-center mb-10 text-purple-700">
          Our <span className="text-blue-600">Mission</span> in Action
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-lg">
          We began this journey after seeing so many women struggle silently
          with PCOS — a condition often misunderstood or overlooked. Our goal is
          to build a space where women can find understanding, support, and
          empowerment to live fully.
        </p>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[ 
            {
              title: "Awareness Campaigns",
              desc: "Hosting community talks and online campaigns to spread awareness about PCOS.",
            },
            {
              title: "Support Groups",
              desc: "Facilitating safe spaces for women to share their journeys and find emotional support.",
            },
            {
              title: "Health Resources",
              desc: "Providing education on lifestyle management, medical options, and nutrition.",
            },
            {
              title: "Nutrition & Fitness",
              desc: "Creating wellness guides specifically designed for women with PCOS.",
            },
            {
              title: "Mentorship",
              desc: "Pairing members with mentors for guidance on health and career balance.",
            },
            {
              title: "Community Building",
              desc: "Partnering with organizations and local clinics to expand outreach.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-purple-50 rounded-xl shadow hover:shadow-lg transition transform hover:scale-105"
            >
              <h3 className="font-semibold text-lg text-purple-700 mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW YOU CAN HELP */}
      <section id="help" className="px-6 py-16 md:px-12 lg:px-24 text-center">
        <h2 className="text-3xl font-bold mb-10 text-purple-700">
          How <span className="text-purple-600">You</span> Can Help
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[ 
            {
              title: "Volunteer",
              desc: "Join our events or online programs to help create awareness and support others.",
              btn: "Apply to Volunteer",
            },
            {
              title: "Spread Awareness",
              desc: "Share our mission with your friends and family — every voice counts.",
              btn: "Start Sharing",
            },
            {
              title: "Partner with Us",
              desc: "Collaborate with us to organize outreach programs or sponsor events.",
              btn: "Become a Partner",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-8 bg-white rounded-xl shadow hover:shadow-lg transition border border-purple-100"
            >
              <h3 className="font-semibold text-lg text-purple-700 mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{item.desc}</p>

              <a
                href="https://wa.me/09024519294"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition transform hover:scale-105 inline-block"
              >
                {item.btn}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* STORIES SECTION */}
      <section
        id="stories"
        className="px-6 py-16 md:px-12 lg:px-24 bg-gradient-to-b from-blue-50 to-white text-center"
      >
        <h2 className="text-3xl font-bold text-center mb-10 text-purple-700">
          Stories of <span className="text-blue-600">Strength</span> and{" "}
          <span className="text-purple-600">Hope</span>
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[ 
            {
              name: "Sarah M.",
              text: "PCOS made me feel lost, but through this community I found strength and balance again.",
            },
            {
              name: "Mary P.",
              text: "Learning about nutrition and stress management helped me regain confidence and control.",
            },
            {
              name: "Grace T.",
              text: "Being part of this network reminded me that I’m not alone — and that healing is possible.",
            },
          ].map((story, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow hover:shadow-md transition"
            >
              <p className="text-gray-600 italic mb-3">"{story.text}"</p>
              <p className="font-semibold text-purple-700">– {story.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section
        id="mission"
        className="relative overflow-hidden px-6 py-16 md:px-12 lg:px-24 text-center"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-blue-600"></div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="w-16 h-16 bg-white rounded-full mx-auto mb-6"></div>

          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Connected With Our Community
          </h2>

          <p className="text-white max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
            Get the latest PCOS health tips, inspiring stories, event updates, and
            resources delivered straight to your inbox. Join our supportive community
            today.
          </p>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-black mb-6">
                What You'll Receive:
              </h3>

              <ul className="space-y-4 text-gray-700 text-base inline-block text-left">
                <li className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  Weekly PCOS health and wellness tips
                </li>

                <li className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  Success stories from our community
                </li>

                <li className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  Early access to events and workshops
                </li>

                <li className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  Free downloadable resources and guides
                </li>

                <li className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  Updates on new support programs
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14 text-white">
            <div>
              <h4 className="text-4xl font-bold mb-1">2,500+</h4>
              <p className="text-base text-white/80">
                Newsletter Subscribers
              </p>
            </div>

            <div>
              <h4 className="text-4xl font-bold mb-1">50+</h4>
              <p className="text-base text-white/80">
                Health Tips Shared
              </p>
            </div>

            <div>
              <h4 className="text-4xl font-bold mb-1">Weekly</h4>
              <p className="text-base text-white/80">
                Community Updates
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="px-6 py-16 md:px-12 lg:px-24 text-center">
        <h2 className="text-3xl font-bold mb-6 text-purple-700">
          Get in <span className="text-purple-600">Touch</span>
        </h2>
        <p className="text-gray-600 mb-10 text-lg">
          We’re here to support you every step of the way. Reach out to us any
          time.
        </p>

        <div className="grid gap-6 md:grid-cols-3 mb-12">
          {[ 
            {
              title: "Email Us",
              info: "hello@pcoswellness.org",
            },
            {
              title: "WhatsApp Support",
              info: "+234 902 451 9294",
            },
            {
              title: "Support Forum",
              info: "Join our online community today",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white border p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-purple-700 font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.info}</p>
            </div>
          ))}
        </div>

        {/* Footer Contact Form */}
        <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-purple-700">
            Quick Message
          </h3>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border rounded-md px-4 py-2 focus:outline-purple-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border rounded-md px-4 py-2 focus:outline-purple-500"
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              className="border rounded-md px-4 py-2 focus:outline-purple-500"
            />

            {/* THIS BUTTON LEFT UNCHANGED */}
            <button className="bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-purple-900 text-white py-10 text-center">
        <h3 className="font-semibold text-lg mb-2">PCOS Wellness NGO</h3>
        <p className="text-sm max-w-2xl mx-auto mb-4">
          Empowering women across the world to understand, manage, and overcome
          PCOS through awareness, support, and education.
        </p>
        <p className="text-xs text-purple-300">
          © {new Date().getFullYear()} PCOS Wellness NGO. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;