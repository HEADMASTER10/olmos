import { motion } from "framer-motion";
import { FaCheckCircle, FaUsers, FaAward, FaDumbbell, FaHeart, FaStar, FaTrophy, FaMedal, FaClock } from "react-icons/fa";

const About = () => {
  const trainers = [
    {
      name: "Hoshimjon",
      role: "Kuch mashqlari bo'yicha bosh murabbiy",
      bio: "15+ yillik tajribaga ega sobiq professional sportchi. Powerlifting va funktsional fitnes bo'yicha mutaxassis.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Bakhtiyor",
      role: "Kardio va HIIT mutaxassisi",
      bio: "Yuqori intensivlikdagi interval mashqlari va chidamlilikni oshirish bo'yicha sertifikatlangan shaxsiy murabbiy.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
  ];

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
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-amber-400/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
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
            OLMOS HAQIDA
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-2xl max-w-4xl mx-auto text-gray-300 leading-relaxed"
          >
            Oddiy sport zali emas - biz kuch, intizom va qat'iyat orqali hayotni o'zgartirishga intilayotgan 
            fitness ixlosmandlari, sportchilar va kundalik odamlar jamoamiz.
          </motion.p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-amber-400 mb-8">
                BIZNING MAQSADIMIZ
              </h2>
              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  OLMOSda har bir kishi jahon darajasidagi fitness inshootlari va professional murabbiylik xizmatlariga 
                  ega bo'lishi kerakligiga ishonamiz. Bizning maqsadimiz - shaxslar chekamlarini kengaytirishi, 
                  maqsadlariga erishishi va o'zlarining eng yaxshi versiyasiga aylanishi uchun muhit yaratishdir.
                </p>
                <p>
                  Biz zamonaviy uskunalar, shaxsiy mashg'ulot dasturlari va har bir a'zoni motivatsiya qiladigan va 
                  ilhomlantiradigan qo'llab-quvvatlovchi jamoa taqdim etishga majburmiz. Siz boshlang'ich yoki 
                  elit sportchi bo'lingingizdan qat'iy nazar, biz sizning fitness sayohatingizni har qadamda qo'llab-quvvatlashga tayyormiz.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="OLMOS Sport zali maqsadi"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-900">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-bold text-amber-400 mb-6">BIZNING ASOSIY QADRIYATLARIMIZ</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              OLMOSda biz qilayotgan har bir ishni yo'naltiruvchi tamoyillar
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <FaHeart className="text-4xl text-amber-400" />,
                title: "Fitnessga ishtiyoq",
                description: "Biz fitness bilan yashaymiz va nafas olamiz. Bizning qiziqishimiz yuqumli va har bir a'zoning muvaffaqiyatiga erishishiga yordam beradi."
              },
              {
                icon: <FaStar className="text-4xl text-amber-400" />,
                title: "Xizmatda a'lochilik",
                description: "Biz uskunalar texnik xizmatidan tortib a'zolarni qo'llab-quvvatlashgacha bo'lgan hamma narsada eng yuqori standartlarni saqlaymiz."
              },
              {
                icon: <FaTrophy className="text-4xl text-amber-400" />,
                title: "Doimiy takomillashtirish",
                description: "Biz har doim rivojlanayotgan, o'rganayotgan va eng yaxshi fitness tajribasini taqdim etish uchun yaxshilanayotganmiz."
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="text-center p-8 bg-gray-800 rounded-2xl hover:bg-gray-700 transition-all duration-300"
              >
                <div className="mb-6 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gray-800">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-amber-400 mb-6">OLMOS RAQAMLARDA</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-4">
              Jamoamizda qilgan ta'sirimiz
            </p>
            <p className="text-lg text-amber-300 max-w-3xl mx-auto">
              Erkaklar uchun: 8:00 - 20:00 | Ayollar uchun: 20:00 - 24:00
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Faol a'zolar", icon: <FaUsers className="text-3xl text-amber-400 mx-auto mb-3" /> },
              { value: "100+", label: "Uskunalar", icon: <FaDumbbell className="text-3xl text-amber-400 mx-auto mb-3" /> },
              { value: "8:00-24:00", label: "Ish vaqti", icon: <FaClock className="text-3xl text-amber-400 mx-auto mb-3" /> },
              { value: "15+", label: "Yillik tajriba", icon: <FaMedal className="text-3xl text-amber-400 mx-auto mb-3" /> },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-900 p-8 rounded-2xl shadow-2xl hover:shadow-amber-500/20 transition-all duration-300"
              >
                {stat.icon}
                <div className="text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gray-900">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-bold text-amber-400 mb-6">
              MUTAXASSIS JAMOAMIZ BILAN TANISHING
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Sizning fitness muvaffaqiyatingizga bag'ishlangan sertifikatlangan professionallar
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {trainers.map((trainer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl hover:shadow-amber-500/20 transition-all duration-500 group"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={trainer.image} 
                    alt={trainer.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white text-center mb-2">
                    {trainer.name}
                  </h3>
                  <p className="text-amber-400 text-center mb-3 font-medium">
                    {trainer.role}
                  </p>
                  <p className="text-gray-300 text-center text-sm leading-relaxed">
                    {trainer.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="OLMOS Sport zali tarixi"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-4xl font-bold text-amber-400 mb-8">BIZNING HIKOYAMIZ</h2>
              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  OLMOS 2009-yilda Uychi va undan tashqaridagi fitness ixlosmandlari uchun ikkinchi uy bo'ladigan 
                  sport zali yaratishning oddiy g'oyasi bilan tashkil etilgan. Kichik sport zalidan boshlangan 
                  loyiha keng qamrovli fitness markaziga aylandi.
                </p>
                <p>
                  Yillar davomida biz zamonaviy uskunalarga sarmoya kiritdik, inshootlarimizni kengaytirdik va 
                  ishtiyoqli professionallardan iborat jamoa tuzdik. Lekin shaxsiy xizmat va jamoaviylik qurishga 
                  bo'lgan sadoqatimiz hech qachon sushamadi.
                </p>
                <p>
                  Bugungi kunda OLMOS ishtiyoq va maqsad uchrashganda nimalarga erishish mumkinligining yorqin 
                  misolidir. Minglab a'zolarning hayotini o'zgartirishga va fitness maqsadlariga erishishiga 
                  yordam berganimizdan faxrlanamiz.
                </p>
              </div>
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
            <h2 className="text-4xl font-bold text-amber-400 mb-6">
              OLMOS OILASIGA QO'SHILISHGA TAYYORMISIZ?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
              Ishtiyoq, professionallik va jamoaviylikning fitness sayohatingizda qanday farq qilishini his qiling
            </p>
            <motion.a
              href="/contact"
              className="inline-block bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 px-10 py-4 rounded-full font-bold text-xl hover:from-amber-500 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              BUGUNDAN BOSHLANG
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;