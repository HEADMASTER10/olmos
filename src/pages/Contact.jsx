import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaDumbbell,
  FaClock,
  FaGlobe,
  FaWhatsapp,
  FaInstagram,
  FaFacebook
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };
  
  return (
    <div className="pt-20 bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black py-32 overflow-hidden">
        {/* Background with space-like elements */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center bg-no-repeat opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(25)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-amber-400/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -15, 0],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-8"
          >
            <FaDumbbell className="text-6xl text-amber-400 mx-auto mb-6" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent"
          >
            BIZ BILAN BOG'LANING
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-2xl max-w-4xl mx-auto text-gray-300 leading-relaxed"
          >
            Fitness sayohatingizni boshlashga tayyormisiz? Bizning inshootlarimiz haqida savollaringiz bormi? 
            Biz maqsadlaringizga erishishingizga yordam berish uchun shu yerdamiz.
          </motion.p>
        </div>
      </section>
      
      {/* Contact Information & Form Section */}
      <section className="py-24 bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl font-bold text-amber-400 mb-8">
                  Aloqa Ma'lumotlari
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                  Ushbu kanallar orqali biz bilan bog'laning. Biz sizning fitness sayohatingizni qo'llab-quvvatlashga tayyormiz.
                </p>
              </div>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="bg-amber-400/20 p-4 rounded-full">
                    <FaMapMarkerAlt className="text-2xl text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Manzilimiz</h3>
                    <p className="text-gray-300 text-lg leading-relaxed">
                      Uychi tumani<br />
                      Namangan viloyati, O'zbekiston
                    </p>
                    <button 
                      onClick={() => window.open('https://maps.google.com/?q=Uychi+Namangan+Uzbekistan', '_blank')}
                      className="text-amber-400 hover:text-amber-300 transition-colors duration-300 mt-2 font-medium"
                    >
                      Yo'nalishni oling →
                    </button>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="bg-amber-400/20 p-4 rounded-full">
                    <FaPhone className="text-2xl text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Telefon</h3>
                    <p className="text-gray-300 text-lg">+998 XX XXX XX XX</p>
                    <p className="text-gray-400">24/7 Qo'llab-quvvatlash mavjud</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="bg-amber-400/20 p-4 rounded-full">
                    <FaEnvelope className="text-2xl text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                    <p className="text-gray-300 text-lg">info@olmos.uz</p>
                    <p className="text-gray-300 text-lg">support@olmos.uz</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="bg-amber-400/20 p-4 rounded-full">
                    <FaClock className="text-2xl text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Ish vaqti</h3>
                    <p className="text-gray-300 text-lg">Erkaklar uchun: 8:00 - 20:00</p>
                    <p className="text-gray-300 text-lg">Ayollar uchun: 20:00 - 24:00</p>
                  </div>
                </div>
              </div>
              
              {/* Social Media */}
              <div className="pt-8 border-t border-gray-700">
                <h3 className="text-xl font-bold text-white mb-4">Ijtimoiy tarmoqlar</h3>
                <div className="flex space-x-4">
                  <a href="#" className="bg-amber-400/20 p-3 rounded-full hover:bg-amber-400/30 transition-all duration-300">
                    <FaInstagram className="text-xl text-amber-400" />
                  </a>
                  <a href="#" className="bg-amber-400/20 p-3 rounded-full hover:bg-amber-400/30 transition-all duration-300">
                    <FaFacebook className="text-xl text-amber-400" />
                  </a>
                  <a href="#" className="bg-amber-400/20 p-3 rounded-full hover:bg-amber-400/30 transition-all duration-300">
                    <FaWhatsapp className="text-xl text-amber-400" />
                  </a>
                </div>
              </div>
            </motion.div>
            
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-gray-900 rounded-2xl shadow-2xl p-8 border border-gray-700">
                <h2 className="text-3xl font-bold text-amber-400 mb-8">
                  Xabar Yuboring
                </h2>
                
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-green-900/50 border border-green-500 text-green-300 rounded-lg"
                  >
                    Xabaringiz uchun tashakkur! Biz 24 soat ichida siz bilan bog'lanamiz.
                  </motion.div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-gray-300 mb-2 font-medium">
                        To'liq ismingiz *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                        placeholder="To'liq ismingiz"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-gray-300 mb-2 font-medium">
                        Email manzilingiz *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                        placeholder="sizning@email.com"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-gray-300 mb-2 font-medium">
                        Telefon raqamingiz
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                        placeholder="+998 XX XXX XX XX"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-gray-300 mb-2 font-medium">
                        Mavzu *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-white transition-all duration-300"
                      >
                        <option value="">Mavzuni tanlang</option>
                        <option value="A'zolik so'rovi">A'zolik so'rovi</option>
                        <option value="Shaxsiy mashg'ulotlar">Shaxsiy mashg'ulotlar</option>
                        <option value="Guruh mashg'ulotlari">Guruh mashg'ulotlari</option>
                        <option value="Uskunalar haqida savollar">Uskunalar haqida savollar</option>
                        <option value="Umumiy ma'lumot">Umumiy ma'lumot</option>
                        <option value="Boshqa">Boshqa</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-gray-300 mb-2 font-medium">
                      Xabar *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300 resize-none"
                      placeholder="Fitness maqsadlaringiz haqida ayting yoki savollaringizni bering..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 py-4 px-8 rounded-lg font-bold text-lg hover:from-amber-500 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 shadow-2xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-900"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Yuborilmoqda...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane className="mr-3" />
                        Xabar Yuborish
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Location & Map Section */}
      <section className="py-24 bg-gray-900">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-amber-400 mb-6">Bizni Toping</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Uychi, Namangan markazida joylashgan - osongina kirish mumkin va sizni qabul qilishga tayyormiz
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Location Details */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-white">Bu Yerga Borish</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <FaMapMarkerAlt className="text-2xl text-amber-400 mt-1" />
                    <div>
                      <h4 className="text-xl font-semibold text-white mb-2">Manzil</h4>
                      <p className="text-gray-300 text-lg leading-relaxed">
                        Uychi tumani<br />
                        Namangan viloyati, O'zbekiston
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <FaGlobe className="text-2xl text-amber-400 mt-1" />
                    <div>
                      <h4 className="text-xl font-semibold text-white mb-2">Orientirlar</h4>
                      <p className="text-gray-300 text-lg leading-relaxed">
                        Uychi Markaziy Bozori yaqinida<br />
                        Asosiy transport markaziga yaqin
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <FaClock className="text-2xl text-amber-400 mt-1" />
                    <div>
                      <h4 className="text-xl font-semibold text-white mb-2">Tashrif buyurish uchun eng yaxshi vaqt</h4>
                      <p className="text-gray-300 text-lg leading-relaxed">
                        Erta tong (6-8 AM) xotirjam mashg'ulotlar uchun<br />
                        Kechqurun (6-9 PM) ijtimoiy muhit uchun
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-6">
                  <button 
                    onClick={() => window.open('https://maps.google.com/?q=Uychi+Namangan+Uzbekistan', '_blank')}
                    className="bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 px-8 py-3 rounded-full font-bold hover:from-amber-500 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 shadow-2xl"
                  >
                    Google Xaritalarda Ochish
                  </button>
                </div>
              </div>
            </motion.div>
            
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
                {/* Google Maps Embed */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3048.1234567890123!2d71.12345678901234!3d40.12345678901234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDA3JzM0LjQiTiA3McKwMDcnMzQuNCJF!5e0!3m2!1sen!2suz!4v1234567890123"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-96"
                  title="OLMOS Sport zali Manzili"
                ></iframe>
              </div>
              
              <p className="text-center text-gray-400 text-sm">
                Uychi, Namangandagi OLMOS sport zali joylashuvini ko'rsatadigan interaktiv xarita
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-gray-800 to-gray-900">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-amber-400 mb-6">
              Fitness Sayohatingizni Boshlashga Tayyormisiz?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
              OLMOSga bugun qo'shiling va sizning muvaffaqiyatingizga bag'ishlangan jamoaning bir qismiga aylaning. 
              Sizning o'zgarishingiz bir qadamdan boshlanadi.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button 
                onClick={() => window.open('https://maps.google.com/?q=Uychi+Namangan+Uzbekistan', '_blank')}
                className="bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 px-10 py-4 rounded-full font-bold text-xl hover:from-amber-500 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 shadow-2xl"
              >
                Bugun Tashrif Buyuring
              </button>
              <a
                href="tel:+998XXXXXXXXX"
                className="border-2 border-amber-400 text-amber-400 px-10 py-4 rounded-full font-bold text-xl hover:bg-amber-400 hover:text-gray-900 transition-all duration-300"
              >
                Hozir Qo'ng'iroq Qiling
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;