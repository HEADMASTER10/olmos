import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaDumbbell, FaUsers, FaClock, FaMapMarkerAlt, FaPhone, FaEnvelope, FaStore, FaCrown, FaShower, FaWifi, FaParking, FaLock, FaMedal, FaCheck } from "react-icons/fa";

const Home = () => {
  return (
    <div className="pt-20 bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with space-like elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center bg-no-repeat opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
        </div>
        
        {/* Enhanced floating stars effect */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(80)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                backgroundColor: i % 3 === 0 ? '#f59e0b' : i % 2 === 0 ? '#f97316' : '#ef4444',
                animationDelay: `${Math.random() * 5}s`
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                y: [0, -20, 0]
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, type: "spring", stiffness: 100 }}
            className="mb-8"
          >
            <FaDumbbell className="text-8xl text-amber-400 mx-auto mb-6" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent"
          >
            OLMOS
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-2xl md:text-3xl font-light mb-4 text-gray-300"
          >
            Uychi shahridagi eng yaxshi sport zali
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-lg md:text-xl mb-12 max-w-3xl mx-auto text-gray-400"
          >
            Uychi shahrida boshqa hech qanday sport zali sizga taqdim eta olmaydigan 
            zamonaviy jihozlarning eng yaxshilari. O'z do'koningiz va professional murabbiylar bilan.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 px-10 py-4 rounded-full font-bold text-lg hover:from-amber-500 hover:to-orange-600 transition-all duration-300 shadow-2xl block"
              >
                Mashg'ulotlarni boshlash
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/about"
                className="border-2 border-amber-400 text-amber-400 px-10 py-4 rounded-full font-bold text-lg hover:bg-amber-400 hover:text-gray-900 transition-all duration-300 block"
              >
                Ko'proq ma'lumot
              </Link>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Enhanced scroll indicator */}
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-amber-400 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-3 bg-amber-400 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>
      
      {/* Features Section */}
      <section className="py-24 bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-5xl font-bold text-amber-400 mb-6"
            >
              Nega OLMOSni tanlash kerak?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto"
            >
              Uychi shahrida boshqa hech qanday sport zali sizga taqdim eta olmaydigan 
              zamonaviy jihozlarning eng yaxshilari va professional murabbiylar
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Eng zamonaviy jihozlarning eng yaxshilari",
                description: "Uychi shahrida boshqa hech qanday sport zali sizga taqdim eta olmaydigan zamonaviy jihozlarning eng yaxshilari. Har bir jihoz maksimal samaradorlik va xavfsizlik uchun mo'ljallangan.",
                icon: "🏋️",
                image: "https://images.unsplash.com/photo-1517963628607-235ccdd5476c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              },
              {
                title: "Professional murabbiylar",
                description: "Hoshimjon va Bakhtiyor kabi malakali mutaxassislar. Sizning maqsadlaringiz va fitness darajangizga moslashtirilgan shaxsiy mashg'ulot dasturlari.",
                icon: "💪",
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              },
              {
                title: "O'z do'koningiz",
                description: "Protein, creatine, gainer va boshqa barcha sport mahsulotlari. Sizga kerakli hamma narsa bir joyda, eng yaxshi narxlarda.",
                icon: "🛍️",
                image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl hover:shadow-amber-500/20 transition-all duration-500 group"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold text-amber-400 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Operating Hours Section */}
      <section className="py-24 bg-gray-900">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-amber-400 mb-6">Ishlash vaqtlari</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Sizning qulay vaqtingizda mashg'ulotlar o'tkazish imkoniyati
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-white">Kunlik jadval</h3>
                
                <div className="space-y-4">
                  <motion.div 
                    whileHover={{ scale: 1.03 }}
                    className="flex items-center justify-between p-4 bg-gray-800 rounded-xl"
                  >
                    <div className="flex items-center space-x-3">
                      <FaClock className="text-2xl text-amber-400" />
                      <span className="text-lg font-medium text-white">Erkaklar uchun</span>
                    </div>
                    <span className="text-amber-400 font-bold text-lg">08:00 - 12:00</span>
                  </motion.div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.03 }}
                    className="flex items-center justify-between p-4 bg-gray-800 rounded-xl"
                  >
                    <div className="flex items-center space-x-3">
                      <FaClock className="text-2xl text-amber-400" />
                      <span className="text-lg font-medium text-white">Ayollar uchun</span>
                    </div>
                    <span className="text-amber-400 font-bold text-lg">12:00 - 22:00</span>
                  </motion.div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.03 }}
                    className="flex items-center justify-between p-4 bg-amber-400/20 rounded-xl border border-amber-400"
                  >
                    <div className="flex items-center space-x-3">
                      <FaCrown className="text-2xl text-amber-400" />
                      <span className="text-lg font-medium text-white">Umumiy vaqt</span>
                    </div>
                    <span className="text-amber-400 font-bold text-lg">08:00 - 22:00</span>
                  </motion.div>
                </div>
                
                <p className="text-gray-300 text-lg">
                  Har kuni, dam olish kunlarisiz ham ishlaymiz. 
                  Sizning qulay vaqtingizda mashg'ulotlar o'tkazish imkoniyati.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1558618666-fb1d56a9a3a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="OLMOS Sport zali vaqtlari"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Pricing Section */}
      <section className="py-24 bg-gray-800">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-amber-400 mb-6">Narxlar</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Barcha imkoniyatlar bir oyda faqat 250,000 so'm
            </p>
          </motion.div>
          
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700"
            >
              <div className="p-8 md:p-12">
                <div className="text-center mb-10">
                  <div className="text-5xl font-bold text-amber-400 mb-4">250,000 <span className="text-2xl text-gray-300">so'm/oy</span></div>
                  <p className="text-gray-400 text-lg">Barcha xizmatlarni o'z ichiga oladi</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white mb-4">Sport zali imkoniyatlari:</h3>
                    
                    <div className="flex items-center space-x-3">
                      <FaCheck className="text-amber-400 text-xl" />
                      <span className="text-gray-300">Zamonaviy jihozlar</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <FaCheck className="text-amber-400 text-xl" />
                      <span className="text-gray-300">Kardio zonasi</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <FaCheck className="text-amber-400 text-xl" />
                      <span className="text-gray-300">Kuch mashqlari zonasi</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <FaCheck className="text-amber-400 text-xl" />
                      <span className="text-gray-300">Guruh mashg'ulotlari</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white mb-4">Qo'shimcha xizmatlar:</h3>
                    
                    <div className="flex items-center space-x-3">
                      <FaShower className="text-amber-400 text-xl" />
                      <span className="text-gray-300">Shower xonalari</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <FaLock className="text-amber-400 text-xl" />
                      <span className="text-gray-300">Shkafchalar</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <FaWifi className="text-amber-400 text-xl" />
                      <span className="text-gray-300">Bepul Wi-Fi</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <FaParking className="text-amber-400 text-xl" />
                      <span className="text-gray-300">Bepul parking</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-10 text-center">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      to="/contact"
                      className="bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 px-10 py-4 rounded-full font-bold text-lg hover:from-amber-500 hover:to-orange-600 transition-all duration-300 shadow-2xl inline-block"
                    >
                      A'zo bo'lish
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Store Section */}
      <section className="py-24 bg-gray-900">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-amber-400 mb-6">O'z do'koningiz</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Sizga kerakli barcha sport mahsulotlari bir joyda, eng yaxshi narxlarda
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.02 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="OLMOS Sport do'koni"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-white">Sport mahsulotlari</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Bizning do'konimizda siz barcha kerakli sport mahsulotlarini topasiz. 
                  Eng sifatli va xavfsiz mahsulotlar faqat bizda.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: <FaStore className="text-3xl text-amber-400 mx-auto mb-3" />, title: "Protein", desc: "Eng yaxshi brendlar" },
                  { icon: <FaStore className="text-3xl text-amber-400 mx-auto mb-3" />, title: "Creatine", desc: "Kuch va massani oshirish" },
                  { icon: <FaStore className="text-3xl text-amber-400 mx-auto mb-3" />, title: "Gainer", desc: "Tez o'sish uchun" },
                  { icon: <FaStore className="text-3xl text-amber-400 mx-auto mb-3" />, title: "Boshqa", desc: "Sport jihozlari" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -10, backgroundColor: "#1f2937" }}
                    className="text-center p-6 bg-gray-800 rounded-xl transition-all duration-300"
                  >
                    {item.icon}
                    <div className="text-2xl font-bold text-white">{item.title}</div>
                    <div className="text-gray-400">{item.desc}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Location & Contact Section */}
      <section className="py-24 bg-gray-900">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-amber-400 mb-6">Bizni toping</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Uychi shahri markazida joylashgan, transport markaziga yaqin
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                {[
                  { icon: <FaMapMarkerAlt className="text-2xl text-amber-400" />, title: "Manzil", desc: "Uychi tumani, Namangan viloyati, O'zbekiston" },
                  { icon: <FaClock className="text-2xl text-amber-400" />, title: "Ishlash vaqti", desc: "Har kuni 08:00 - 22:00" },
                  { icon: <FaPhone className="text-2xl text-amber-400" />, title: "Telefon", desc: "+998 XX XXX XX XX" },
                  { icon: <FaEnvelope className="text-2xl text-amber-400" />, title: "Email", desc: "info@olmos.uz" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 10 }}
                    className="flex items-center space-x-4"
                  >
                    {item.icon}
                    <div>
                      <h4 className="text-xl font-semibold text-white">{item.title}</h4>
                      <p className="text-gray-300 text-lg">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="inline-block bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 px-8 py-3 rounded-full font-bold hover:from-amber-500 hover:to-orange-600 transform hover:scale-105 transition-all duration-300"
                >
                  Yo'lanishni olish
                </Link>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1545486332-9e09994c115f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="OLMOS Sport zali joylashuvi"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold text-amber-400 mb-6">
              O'z hayotingizni o'zgartirishga tayyormisiz?
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
              OLMOS oilasiga bugun qo'shiling va o'zingizning eng kuchli versiyangiz bo'lish 
              yo'lida birinchi qadamni tashlang
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 px-12 py-4 rounded-full font-bold text-xl hover:from-amber-500 hover:to-orange-600 transition-all duration-300 shadow-2xl block"
                >
                  Hozir qo'shiling
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/about"
                  className="border-2 border-amber-400 text-amber-400 px-12 py-4 rounded-full font-bold text-xl hover:bg-amber-400 hover:text-gray-900 transition-all duration-300 block"
                >
                  Ko'proq ma'lumot
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;