import React from 'react'


const About = () => {
  return (
  <div className="flex flex-col">
  {/* Hero Section */}
  <section className="bg-gradient-to-r from-purple-600 to-purple-400 text-white py-20">
    <div className="container mx-auto text-center px-4">
      <h1 className="text-4xl font-bold mb-4">Who We Are</h1>
      <p className="text-lg max-w-xl mx-auto">
        Robotics is dedicated to bringing the latest robotics accessories to enthusiasts and professionals alike.
        We combine quality, innovation, and reliability to help you build smarter, faster, and better.
        Founded in 2023, we started with a simple idea – to make robotics accessible to everyone. From humble beginnings
        to becoming a trusted supplier, our journey is driven by curiosity and creativity.
      </p>
    </div>
  </section>
  {/* Mission & Vision */}
  <section className=" bg-[#16213e py-16 px-4">
    <div className="container mx-auto ] max-w-4xl text-center">
      <h2 className="text-3xl font-bold text-black mb-8">Mission &amp; Vision</h2>
      <div className="grid md:grid-cols-2  gap-6 ">
        <div className="bg-white/10 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-black bg-purple-500 mb-4">Our Mission</h3>
          <p>To provide innovative, high-quality robotics accessories that empower creators and engineers worldwide.</p>
        </div>
        <div className="bg-white/10 p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-white bg-purple-500 mb-4">Our Vision</h3>
          <p>To be the leading hub for robotics innovation and learning.</p>
        </div>
      </div>
    </div>
  </section>
  {/* Our Values */}
  <section className="py-16 bg-white  px-4">
    <div className="container mx-auto max-w-4xl text-center">
      <h2 className="text-3xl font-bold text-purple-700 mb-8">Our Values</h2>
      <div className="grid md:grid-cols-4 gap-10">
        <div className="bg-purple-500  p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="text-purple-400 text-4xl mb-2">💡</div>
          <h4 className="font-semibold text-lg mb-2">Innovation</h4>
          <p className="text-white text-sm">We embrace creativity and innovation in everything we do.</p>
        </div>
        <div className="bg-purple-500 p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="text-blue-400 text-4xl mb-2">✅</div>
          <h4 className="font-semibold text-lg mb-2">Quality</h4>
          <p className="text-white text-sm">Every product is carefully tested for superior quality.</p>
        </div>
        <div className="bg-purple-500  p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="text-purple-400 text-4xl mb-2">💙</div>
          <h4 className="font-semibold text-lg mb-2">Customer Focus</h4>
          <p className="text-white text-sm">We prioritize our customers in every decision we make.</p>
        </div>
        <div className="bg-purple-500  p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="text-blue-400 text-4xl mb-2">🌱</div>
          <h4 className="font-semibold text-lg mb-2">Sustainability</h4>
          <p className="text-white text-sm">We are committed to environmentally friendly practices.</p>
        </div>
      </div>
    </div>
  </section>
  {/* FOOTER */}
  <footer className="glass-effect border-t border-brand-light/30 footer-blend overflow-hidden mt-12">
    <div className="container mx-auto px-4 md:px-8 py-8 md:py-12">
      <div className="grid grid-cols-2 md:grid-cols-6 gap-y-10 gap-x-8">
        {/* Branding */}
        <div className="col-span-2 md:col-span-2 space-y-4 pr-8">
          <div className="flex items-center space-x-2">
            <div>
              <img src="logo.png" alt="Robotics Logo" className="h-16 w-16" />
            </div>
            {/* <div
                      class="w-10 h-10 md:w-16 md:h-16 lg:w-20 lg:h-20 aspect-square rounded-full border-2 md:border-4 border-brand-light/70 flex items-center justify-center bg-brand-dark/20 overflow-hidden glow-link">
                      <img src="img\logo\logo_high_png[1].png" alt="Robotics Logo"
                          class="w-full h-full object-contain aspect-square rounded-full">
                  </div> */}
            <span className="text-2xl font-bold tracking-tight glow-link">ROBOTICS</span>
          </div>
          <p className="text-sm text-black max-w-xs">
            Elevating digital experiences with intuitive design and powerful technology.
          </p>
          {/* <a href="#newsletter"
                  class="inline-block px-4 py-2 text-sm font-semibold bg-brand-light hover:bg-brand-dark text-brand-dark rounded-lg transition duration-300 shadow-lg glow-btn">
                  Join Our Newsletter
              </a> */}
        </div>
        {/* Company Links */}
        <div className="col-span-1">
          <h3 className="text-lg font-bold mb-4 text-white-400 glow-link bg-purple-500 text-white px-1 py-1 rounded-lg text-center">
            Company</h3>
          <ul className="space-y-3 text-sm ">
            <li><a href="#" className="text-black glow-link">About Us</a></li>
            <li><a href="#" className="text-black glow-link">Careers (We're Hiring!)</a></li>
            <li><a href="#" className="text-black glow-link">Our Team</a></li>
            <li><a href="#" className="text-black glow-link">Press &amp; Media</a></li>
          </ul>
        </div>
        {/* Resources Links */}
        <div className="col-span-1">
          <h3 className="text-lg font-semibold mb-4 text-brand-light glow-link bg-purple-500 text-white px-1 py-1 rounded-lg text-center">
            Resources</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className=" text-black glow-link">Developer Docs</a></li>
            <li><a href="#" className=" text-black glow-link">Customer Support</a></li>
            <li><a href="#" className="text-black glow-link">FAQ</a></li>
            <li><a href="#" className="text-black glow-link">Product Blog</a></li>
          </ul>
        </div>
        {/* Contact Information */}
        <div className="col-span-2 md:col-span-2 space-y-4">
          <h3 className=" w-40 h-10 text-lg font-semibold mb-4 text-brand-light glow-link bg-purple-500 text-white px-1 py-1 rounded-lg text-center">
            Get In Touch</h3>
          <div className="space-y-2">
            <div className="flex items-center text-sm">
              <i data-lucide="mail" className="w-4 h-4 mr-2 text-brand-light" />
              <a href="mailto:contact@robotics.com" className="text-black glow-link text-black">contact@robotics.com</a>
            </div>
            <div className="flex items-start text-sm">
              <i data-lucide="map-pin" className="w-4 h-4 mr-2 mt-0.5 text-brand-light flex-shrink-0" />
              <span className="text-black">123 Tech Drive, Suite 400, Silicon Valley, CA 94000</span>
            </div>
            <div className="flex items-center text-sm">
              <i data-lucide="phone" className="w-4 h-4 mr-2 text-brand-light" />
              <a href="tel:+15551234567" className="text-black glow-link">(555) 123-4567</a>
            </div>
          </div>
        </div>
      </div>
      <hr className="border-brand-dark/50 my-6" />
      <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-6 md:space-y-0">
        <div className="text-sm text-black">
          © 2025 Robotics, Inc. All rights reserved.
          <span className="block sm:inline-block text-gray-600">|</span>
          <a href="#" className="glow-link ml-1">Privacy Policy</a>
          <span className="hidden sm:inline-block text-gray-600">|</span>
          <a href="#" className="glow-link ml-1">Terms of Service</a>
        </div>
        <div className="flex space-x-4">
          <a href="#" className="text-black rounded-full p-2 bg-brand-dark glow-btn">
            <i data-lucide="twitter" className="w-5 h-5" />
          </a>
          <a href="#" className="text-black rounded-full p-2 bg-brand-dark glow-btn">
            <i data-lucide="linkedin" className="w-5 h-5" />
          </a>
          <a href="#" className=" text-black
 rounded-full p-2 bg-brand-dark glow-btn">
            <i data-lucide="facebook" className="w-5 h-5" />
          </a>
          <a href="#" className="text-black rounded-full p-2 bg-brand-dark glow-btn">
            <i data-lucide="github" className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
    &nbsp;&nbsp;&nbsp;&nbsp;</footer>
</div>


  )
}

export default About
