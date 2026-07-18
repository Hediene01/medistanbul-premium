/* ===== MedIstanbul Premium â€” Main JavaScript ===== */

// ============================================
// TRANSLATIONS (English, Turkish, Arabic)
// ============================================
const translations = {
    en: {
        nav_about: "About Us",
        nav_services: "Services",
        nav_doctors: "Our Doctors",
        nav_testimonials: "Testimonials",
        nav_contact: "Contact",
        nav_cta: "Book Now",
        hero_badge: "â˜… #1 Luxury Medical Center in Istanbul",
        hero_title_1: "Where Science Meets",
        hero_title_2: "Luxury & Excellence",
        hero_desc: "Experience world-class medical care in the heart of Istanbul. Advanced technology, renowned specialists, and the finest hospitality â€” all in one destination.",
        hero_cta1: "Explore Services",
        hero_cta2: "Free Consultation",
        stat_patients: "Happy Patients",
        stat_doctors: "Expert Doctors",
        stat_years: "Years of Excellence",
        stat_satisfaction: "Patient Satisfaction",
        about_tag: "About MedIstanbul",
        about_title: "Redefining Healthcare at the Crossroads of East & West",
        about_text1: "Nestled in the vibrant heart of Istanbul, MedIstanbul Premium stands as a beacon of medical excellence, blending cutting-edge technology with the warmth of Turkish hospitality.",
        about_text2: "Our state-of-the-art facility features the latest medical equipment, private suites with Bosphorus views, and a dedicated international patient coordination team fluent in over 15 languages.",
        about_float1_title: "JCI Accredited",
        about_float1_desc: "International Standard",
        about_float2_title: "80+ Countries",
        about_float2_desc: "Global Patients",
        about_feat1_title: "JCI Accredited",
        about_feat1_desc: "Gold standard certification",
        about_feat2_title: "24/7 Care",
        about_feat2_desc: "Round-the-clock service",
        about_feat3_title: "Global Reach",
        about_feat3_desc: "Patients from 80+ countries",
        about_feat4_title: "VIP Suites",
        about_feat4_desc: "Luxury accommodation",
        services_tag: "Our Expertise",
        services_title: "Premium Medical Services",
        services_subtitle: "From advanced surgical procedures to rejuvenating wellness programs, we provide comprehensive healthcare solutions with unparalleled luxury.",
        service1_title: "Cosmetic Surgery",
        service1_desc: "Rhinoplasty, facelifts, liposuction, and body contouring performed by world-renowned plastic surgeons.",
        service2_title: "Dental Excellence",
        service2_desc: "Hollywood Smile, dental implants, veneers, and full-mouth restoration with premium materials and digital planning.",
        service3_title: "Hair Transplant",
        service3_desc: "FUE & DHI hair transplant techniques with the latest technology, natural results guaranteed by expert surgeons.",
        service4_title: "Eye Surgery",
        service4_desc: "LASIK, cataract surgery, and advanced ophthalmic treatments using state-of-the-art laser technology.",
        service5_title: "Orthopedics",
        service5_desc: "Joint replacement, spine surgery, sports medicine, and physical therapy with cutting-edge robotic assistance.",
        service6_title: "Wellness & Anti-Aging",
        service6_desc: "IV therapy, regenerative medicine, stem cell treatments, and personalized anti-aging programs.",
        service_link: "Learn More â†’",
        service_popular: "Most Popular",
        istanbul_tag: "Why Istanbul?",
        istanbul_title: "The World's Premier Medical Destination",
        istanbul1_title: "Strategic Location",
        istanbul1_desc: "At the crossroads of Europe and Asia, Istanbul is accessible within 4 hours from most major cities worldwide.",
        istanbul2_title: "Cost Advantage",
        istanbul2_desc: "Save up to 70% compared to the US and Europe while receiving the same quality of care and premium experience.",
        istanbul3_title: "Rich Heritage",
        istanbul3_desc: "Combine your medical journey with exploring one of the world's most magnificent cities and its timeless culture.",
        istanbul4_title: "World-Class Facilities",
        istanbul4_desc: "Turkey ranks among the top 10 countries globally for healthcare infrastructure and medical tourism.",
        doctors_tag: "Meet Our Team",
        doctors_title: "World-Renowned Specialists",
        doctors_subtitle: "Our distinguished team of physicians brings decades of experience and international recognition to every patient interaction.",
        doc1_spec: "Cosmetic & Reconstructive Surgery",
        doc1_exp: "20+ Years Experience | Harvard Fellow",
        doc2_spec: "Dental Aesthetics & Implantology",
        doc2_exp: "15+ Years Experience | NYU Graduate",
        doc3_spec: "Hair Transplant & Dermatology",
        doc3_exp: "18+ Years Experience | ISHRS Member",
        doc4_spec: "Ophthalmology & Laser Surgery",
        doc4_exp: "12+ Years Experience | ESCRS Fellow",
        testimonials_tag: "Patient Stories",
        testimonials_title: "What Our Patients Say",
        test1_text: '"The level of care and luxury at MedIstanbul exceeded all my expectations. From the airport pickup to the VIP suite, every detail was perfect. My dental transformation is incredible!"',
        test1_origin: "London, UK â€” Dental Veneers",
        test2_text: '"Ø£ÙØ¶Ù„ ØªØ¬Ø±Ø¨Ø© Ø·Ø¨ÙŠØ© ÙÙŠ Ø­ÙŠØ§ØªÙŠ. Ø§Ù„Ø£Ø·Ø¨Ø§Ø¡ Ù…Ø­ØªØ±ÙÙˆÙ† Ù„Ù„ØºØ§ÙŠØ© ÙˆØ§Ù„Ø±Ø¹Ø§ÙŠØ© ÙƒØ§Ù†Øª Ø§Ø³ØªØ«Ù†Ø§Ø¦ÙŠØ©. Ø£Ù†ØµØ­ Ø§Ù„Ø¬Ù…ÙŠØ¹ Ø¨Ø²ÙŠØ§Ø±Ø© Ù…ÙŠØ¯ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„."',
        test2_origin: "Dubai, UAE â€” Rhinoplasty",
        test3_text: '"Harika bir deneyimdi! SaÃ§ ekimi sonuÃ§larÄ±m mÃ¼kemmel. Doktorlar Ã§ok ilgili ve profesyonel. MedIstanbul\'u herkese tavsiye ederim."',
        test3_origin: "Rome, Italy â€” Hair Transplant",
        process_tag: "Your Journey",
        process_title: "Seamless Treatment Process",
        process1_title: "Free Consultation",
        process1_desc: "Share your goals and receive a personalized treatment plan with transparent pricing from our specialists.",
        process2_title: "Travel & Arrival",
        process2_desc: "We handle everything â€” VIP airport transfer, luxury hotel accommodation, and personal translator.",
        process3_title: "Treatment",
        process3_desc: "World-class medical care in our state-of-the-art facility with comprehensive post-operative support.",
        process4_title: "Recovery & Follow-up",
        process4_desc: "Recover in luxury with 24/7 medical monitoring and lifetime follow-up care from anywhere in the world.",
        contact_tag: "Get in Touch",
        contact_title: "Start Your Journey Today",
        contact_text: "Get a free consultation and personalized treatment plan. Our international patient coordinators are available 24/7.",
        contact_phone_label: "Phone / WhatsApp",
        contact_email_label: "Email",
        contact_address_label: "Address",
        contact_address: "NiÅŸantaÅŸÄ±, TeÅŸvikiye Cad. No:42, ÅžiÅŸli, Istanbul",
        form_title: "Free Consultation Request",
        form_name: "Full Name",
        form_email: "Email",
        form_phone: "Phone / WhatsApp",
        form_service: "Service of Interest",
        form_select: "Select a service...",
        form_message: "Your Message",
        form_submit: "Send Request",
        form_privacy: "ðŸ”’ Your data is encrypted and protected. We respect your privacy.",
        footer_desc: "World-class luxury medical center in the heart of Istanbul, where cutting-edge science meets unparalleled hospitality.",
        footer_services: "Services",
        footer_company: "Company",
        footer_contact: "Contact",
        footer_rights: "All rights reserved."
    },
    tr: {
        nav_about: "HakkÄ±mÄ±zda",
        nav_services: "Hizmetler",
        nav_doctors: "DoktorlarÄ±mÄ±z",
        nav_testimonials: "Hasta YorumlarÄ±",
        nav_contact: "Ä°letiÅŸim",
        nav_cta: "Randevu Al",
        hero_badge: "â˜… Ä°stanbul'un 1 NumaralÄ± LÃ¼ks TÄ±p Merkezi",
        hero_title_1: "Bilimin LÃ¼ks ile",
        hero_title_2: "BuluÅŸtuÄŸu Nokta",
        hero_desc: "Ä°stanbul'un kalbinde dÃ¼nya standartlarÄ±nda tÄ±bbi bakÄ±m deneyimi yaÅŸayÄ±n. Ä°leri teknoloji, Ã¼nlÃ¼ uzmanlar ve en iyi misafirperverlik â€” hepsi tek bir destinasyonda.",
        hero_cta1: "Hizmetleri KeÅŸfet",
        hero_cta2: "Ãœcretsiz DanÄ±ÅŸma",
        stat_patients: "Mutlu Hasta",
        stat_doctors: "Uzman Doktor",
        stat_years: "YÄ±llÄ±k Deneyim",
        stat_satisfaction: "Hasta Memnuniyeti",
        about_tag: "MedIstanbul HakkÄ±nda",
        about_title: "DoÄŸu ile BatÄ±nÄ±n BuluÅŸma NoktasÄ±nda SaÄŸlÄ±ÄŸÄ± Yeniden TanÄ±mlÄ±yoruz",
        about_text1: "Ä°stanbul'un canlÄ± kalbinde yer alan MedIstanbul Premium, son teknolojiyi TÃ¼rk misafirperverliÄŸinin sÄ±caklÄ±ÄŸÄ±yla harmanlayarak tÄ±bbi mÃ¼kemmelliÄŸin simgesi olarak Ã¶ne Ã§Ä±kÄ±yor.",
        about_text2: "Son teknoloji tesisimiz, en yeni tÄ±bbi ekipmanlarÄ±, BoÄŸaz manzaralÄ± Ã¶zel sÃ¼itleri ve 15'ten fazla dilde hizmet veren Ã¶zel uluslararasÄ± hasta koordinasyon ekibini barÄ±ndÄ±rÄ±yor.",
        about_float1_title: "JCI Akrediteli",
        about_float1_desc: "UluslararasÄ± Standart",
        about_float2_title: "80+ Ãœlke",
        about_float2_desc: "KÃ¼resel Hastalar",
        about_feat1_title: "JCI Akrediteli",
        about_feat1_desc: "AltÄ±n standart sertifika",
        about_feat2_title: "7/24 BakÄ±m",
        about_feat2_desc: "Kesintisiz hizmet",
        about_feat3_title: "KÃ¼resel EriÅŸim",
        about_feat3_desc: "80+ Ã¼lkeden hastalar",
        about_feat4_title: "VIP SÃ¼itler",
        about_feat4_desc: "LÃ¼ks konaklama",
        services_tag: "UzmanlÄ±ÄŸÄ±mÄ±z",
        services_title: "Premium TÄ±bbi Hizmetler",
        services_subtitle: "Ä°leri cerrahi prosedÃ¼rlerden genÃ§leÅŸtirme wellness programlarÄ±na kadar, eÅŸsiz lÃ¼ksle kapsamlÄ± saÄŸlÄ±k Ã§Ã¶zÃ¼mleri sunuyoruz.",
        service1_title: "Estetik Cerrahi",
        service1_desc: "Burun estetiÄŸi, yÃ¼z germe, liposuction ve vÃ¼cut ÅŸekillendirme dÃ¼nyaca Ã¼nlÃ¼ plastik cerrahlar tarafÄ±ndan gerÃ§ekleÅŸtirilir.",
        service2_title: "DiÅŸ MÃ¼kemmelliÄŸi",
        service2_desc: "Hollywood GÃ¼lÃ¼ÅŸÃ¼, diÅŸ implantlarÄ±, lamineler ve premium malzemeler ile tam aÄŸÄ±z restorasyonu.",
        service3_title: "SaÃ§ Ekimi",
        service3_desc: "En son teknolojiyle FUE ve DHI saÃ§ ekimi teknikleri, uzman cerrahlar tarafÄ±ndan garantili doÄŸal sonuÃ§lar.",
        service4_title: "GÃ¶z Cerrahisi",
        service4_desc: "LASIK, katarakt ameliyatÄ± ve son teknoloji lazer teknolojisi ile ileri oftalmik tedaviler.",
        service5_title: "Ortopedi",
        service5_desc: "Eklem protezi, omurga cerrahisi, spor hekimliÄŸi ve son teknoloji robotik destekli fizik tedavi.",
        service6_title: "Wellness & Anti-Aging",
        service6_desc: "IV terapi, rejeneratif tÄ±p, kÃ¶k hÃ¼cre tedavileri ve kiÅŸiselleÅŸtirilmiÅŸ anti-aging programlarÄ±.",
        service_link: "Daha Fazla â†’",
        service_popular: "En PopÃ¼ler",
        istanbul_tag: "Neden Ä°stanbul?",
        istanbul_title: "DÃ¼nyanÄ±n Premier Medikal Destinasyonu",
        istanbul1_title: "Stratejik Konum",
        istanbul1_desc: "Avrupa ile Asya'nÄ±n kavÅŸaÄŸÄ±nda, Ä°stanbul dÃ¼nyanÄ±n Ã§oÄŸu bÃ¼yÃ¼k ÅŸehrinden 4 saat iÃ§inde eriÅŸilebilir.",
        istanbul2_title: "Maliyet AvantajÄ±",
        istanbul2_desc: "ABD ve Avrupa ile karÅŸÄ±laÅŸtÄ±rÄ±ldÄ±ÄŸÄ±nda %70'e kadar tasarruf edin, aynÄ± kalitede bakÄ±m ve premium deneyim alÄ±n.",
        istanbul3_title: "Zengin Miras",
        istanbul3_desc: "TÄ±bbi yolculuÄŸunuzu dÃ¼nyanÄ±n en muhteÅŸem ÅŸehirlerinden birini ve zamansÄ±z kÃ¼ltÃ¼rÃ¼nÃ¼ keÅŸfetmekle birleÅŸtirin.",
        istanbul4_title: "DÃ¼nya StandartÄ±nda Tesisler",
        istanbul4_desc: "TÃ¼rkiye, saÄŸlÄ±k altyapÄ±sÄ± ve medikal turizm iÃ§in kÃ¼resel olarak ilk 10 Ã¼lke arasÄ±nda yer almaktadÄ±r.",
        doctors_tag: "Ekibimizle TanÄ±ÅŸÄ±n",
        doctors_title: "DÃ¼nyaca ÃœnlÃ¼ Uzmanlar",
        doctors_subtitle: "SeÃ§kin hekim kadromuz, her hasta etkileÅŸimine onlarca yÄ±llÄ±k deneyim ve uluslararasÄ± tanÄ±nÄ±rlÄ±k getiriyor.",
        doc1_spec: "Estetik & RekonstrÃ¼ktif Cerrahi",
        doc1_exp: "20+ YÄ±l Deneyim | Harvard Fellow",
        doc2_spec: "DiÅŸ EstetiÄŸi & Ä°mplantoloji",
        doc2_exp: "15+ YÄ±l Deneyim | NYU Mezunu",
        doc3_spec: "SaÃ§ Ekimi & Dermatoloji",
        doc3_exp: "18+ YÄ±l Deneyim | ISHRS Ãœyesi",
        doc4_spec: "Oftalmoloji & Lazer Cerrahisi",
        doc4_exp: "12+ YÄ±l Deneyim | ESCRS Fellow",
        testimonials_tag: "Hasta Hikayeleri",
        testimonials_title: "HastalarÄ±mÄ±z Ne Diyor",
        test1_text: '"MedIstanbul\'daki bakÄ±m ve lÃ¼ks seviyesi tÃ¼m beklentilerimi aÅŸtÄ±. HavaalanÄ±ndan karÅŸÄ±lamadan VIP sÃ¼ite kadar her detay mÃ¼kemmeldi. DiÅŸ dÃ¶nÃ¼ÅŸÃ¼mÃ¼m inanÄ±lmaz!"',
        test1_origin: "Londra, Ä°ngiltere â€” DiÅŸ Lamineleri",
        test2_text: '"HayatÄ±mdaki en iyi tÄ±bbi deneyim. Doktorlar son derece profesyonel ve bakÄ±m olaÄŸanÃ¼stÃ¼ydÃ¼. Herkese MedIstanbul\'u ziyaret etmelerini tavsiye ediyorum."',
        test2_origin: "Dubai, BAE â€” Burun EstetiÄŸi",
        test3_text: '"Harika bir deneyimdi! SaÃ§ ekimi sonuÃ§larÄ±m mÃ¼kemmel. Doktorlar Ã§ok ilgili ve profesyonel. MedIstanbul\'u herkese tavsiye ederim."',
        test3_origin: "Roma, Ä°talya â€” SaÃ§ Ekimi",
        process_tag: "YolculuÄŸunuz",
        process_title: "Kusursuz Tedavi SÃ¼reci",
        process1_title: "Ãœcretsiz DanÄ±ÅŸma",
        process1_desc: "Hedeflerinizi paylaÅŸÄ±n ve uzmanlarÄ±mÄ±zdan ÅŸeffaf fiyatlandÄ±rma ile kiÅŸiselleÅŸtirilmiÅŸ tedavi planÄ± alÄ±n.",
        process2_title: "Seyahat & VarÄ±ÅŸ",
        process2_desc: "Her ÅŸeyi biz hallederiz â€” VIP havaalanÄ± transferi, lÃ¼ks otel konaklamasÄ± ve kiÅŸisel tercÃ¼man.",
        process3_title: "Tedavi",
        process3_desc: "Son teknoloji tesisimizde kapsamlÄ± ameliyat sonrasÄ± destekle dÃ¼nya standartlarÄ±nda tÄ±bbi bakÄ±m.",
        process4_title: "Ä°yileÅŸme & Takip",
        process4_desc: "7/24 tÄ±bbi izleme ve dÃ¼nyanÄ±n her yerinden Ã¶mÃ¼r boyu takip bakÄ±mÄ± ile lÃ¼ks iÃ§inde iyileÅŸin.",
        contact_tag: "Ä°letiÅŸime GeÃ§in",
        contact_title: "YolculuÄŸunuza BugÃ¼n BaÅŸlayÄ±n",
        contact_text: "Ãœcretsiz danÄ±ÅŸma ve kiÅŸiselleÅŸtirilmiÅŸ tedavi planÄ± alÄ±n. UluslararasÄ± hasta koordinatÃ¶rlerimiz 7/24 hizmetinizde.",
        contact_phone_label: "Telefon / WhatsApp",
        contact_email_label: "E-posta",
        contact_address_label: "Adres",
        contact_address: "NiÅŸantaÅŸÄ±, TeÅŸvikiye Cad. No:42, ÅžiÅŸli, Ä°stanbul",
        form_title: "Ãœcretsiz DanÄ±ÅŸma Talebi",
        form_name: "Ad Soyad",
        form_email: "E-posta",
        form_phone: "Telefon / WhatsApp",
        form_service: "Ä°lgilenilen Hizmet",
        form_select: "Bir hizmet seÃ§in...",
        form_message: "MesajÄ±nÄ±z",
        form_submit: "Talep GÃ¶nder",
        form_privacy: "ðŸ”’ Verileriniz ÅŸifreli ve korunaklÄ±dÄ±r. GizliliÄŸinize saygÄ± duyuyoruz.",
        footer_desc: "Ä°stanbul'un kalbinde, son teknoloji bilimin eÅŸsiz misafirperverlikle buluÅŸtuÄŸu dÃ¼nya standartlarÄ±nda lÃ¼ks tÄ±p merkezi.",
        footer_services: "Hizmetler",
        footer_company: "Kurumsal",
        footer_contact: "Ä°letiÅŸim",
        footer_rights: "TÃ¼m haklarÄ± saklÄ±dÄ±r."
    },
    ar: {
        nav_about: "Ù…Ù† Ù†Ø­Ù†",
        nav_services: "Ø®Ø¯Ù…Ø§ØªÙ†Ø§",
        nav_doctors: "Ø£Ø·Ø¨Ø§Ø¤Ù†Ø§",
        nav_testimonials: "Ø¢Ø±Ø§Ø¡ Ø§Ù„Ù…Ø±Ø¶Ù‰",
        nav_contact: "Ø§ØªØµÙ„ Ø¨Ù†Ø§",
        nav_cta: "Ø§Ø­Ø¬Ø² Ø§Ù„Ø¢Ù†",
        hero_badge: "â˜… Ø§Ù„Ù…Ø±ÙƒØ² Ø§Ù„Ø·Ø¨ÙŠ Ø§Ù„ÙØ§Ø®Ø± Ø§Ù„Ø£ÙˆÙ„ ÙÙŠ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„",
        hero_title_1: "Ø­ÙŠØ« ÙŠÙ„ØªÙ‚ÙŠ Ø§Ù„Ø¹Ù„Ù…",
        hero_title_2: "Ø¨Ø§Ù„ÙØ®Ø§Ù…Ø© ÙˆØ§Ù„ØªÙ…ÙŠÙ‘Ø²",
        hero_desc: "Ø¹Ø´ ØªØ¬Ø±Ø¨Ø© Ø±Ø¹Ø§ÙŠØ© Ø·Ø¨ÙŠØ© Ø¹Ø§Ù„Ù…ÙŠØ© Ø§Ù„Ù…Ø³ØªÙˆÙ‰ ÙÙŠ Ù‚Ù„Ø¨ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„. ØªÙ‚Ù†ÙŠØ§Øª Ù…ØªÙ‚Ø¯Ù…Ø©ØŒ Ø£Ø·Ø¨Ø§Ø¡ Ù…Ø´Ù‡ÙˆØ±ÙˆÙ†ØŒ ÙˆØ£Ø±Ù‚Ù‰ Ø¶ÙŠØ§ÙØ© â€” ÙƒÙ„ Ø°Ù„Ùƒ ÙÙŠ ÙˆØ¬Ù‡Ø© ÙˆØ§Ø­Ø¯Ø©.",
        hero_cta1: "Ø§ÙƒØªØ´Ù Ø®Ø¯Ù…Ø§ØªÙ†Ø§",
        hero_cta2: "Ø§Ø³ØªØ´Ø§Ø±Ø© Ù…Ø¬Ø§Ù†ÙŠØ©",
        stat_patients: "Ù…Ø±ÙŠØ¶ Ø³Ø¹ÙŠØ¯",
        stat_doctors: "Ø·Ø¨ÙŠØ¨ Ø®Ø¨ÙŠØ±",
        stat_years: "Ø³Ù†ÙˆØ§Øª Ù…Ù† Ø§Ù„ØªÙ…ÙŠØ²",
        stat_satisfaction: "Ø±Ø¶Ø§ Ø§Ù„Ù…Ø±Ø¶Ù‰",
        about_tag: "Ø¹Ù† Ù…ÙŠØ¯ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„",
        about_title: "Ø¥Ø¹Ø§Ø¯Ø© ØªØ¹Ø±ÙŠÙ Ø§Ù„Ø±Ø¹Ø§ÙŠØ© Ø§Ù„ØµØ­ÙŠØ© Ø¹Ù†Ø¯ Ù…Ù„ØªÙ‚Ù‰ Ø§Ù„Ø´Ø±Ù‚ ÙˆØ§Ù„ØºØ±Ø¨",
        about_text1: "ÙŠÙ‚Ø¹ Ù…ÙŠØ¯ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„ Ø¨Ø±ÙŠÙ…ÙŠÙˆÙ… ÙÙŠ Ù‚Ù„Ø¨ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„ Ø§Ù„Ù†Ø§Ø¨Ø¶ Ø¨Ø§Ù„Ø­ÙŠØ§Ø©ØŒ ÙˆÙŠÙ‚Ù ÙƒÙ…Ù†Ø§Ø±Ø© Ù„Ù„ØªÙ…ÙŠØ² Ø§Ù„Ø·Ø¨ÙŠØŒ ÙŠÙ…Ø²Ø¬ Ø¨ÙŠÙ† Ø£Ø­Ø¯Ø« Ø§Ù„ØªÙ‚Ù†ÙŠØ§Øª ÙˆØ¯ÙØ¡ Ø§Ù„Ø¶ÙŠØ§ÙØ© Ø§Ù„ØªØ±ÙƒÙŠØ©.",
        about_text2: "ÙŠØ¶Ù… Ù…Ø±ÙÙ‚Ù†Ø§ Ø§Ù„Ù…ØªØ·ÙˆØ± Ø£Ø­Ø¯Ø« Ø§Ù„Ù…Ø¹Ø¯Ø§Øª Ø§Ù„Ø·Ø¨ÙŠØ©ØŒ ÙˆØ£Ø¬Ù†Ø­Ø© Ø®Ø§ØµØ© ØªØ·Ù„ Ø¹Ù„Ù‰ Ø§Ù„Ø¨ÙˆØ³ÙÙˆØ±ØŒ ÙˆÙØ±ÙŠÙ‚Ø§Ù‹ Ù…Ø®ØµØµØ§Ù‹ Ù„ØªÙ†Ø³ÙŠÙ‚ Ø´Ø¤ÙˆÙ† Ø§Ù„Ù…Ø±Ø¶Ù‰ Ø§Ù„Ø¯ÙˆÙ„ÙŠÙŠÙ† ÙŠØªØ­Ø¯Ø« Ø£ÙƒØ«Ø± Ù…Ù† 15 Ù„ØºØ©.",
        about_float1_title: "Ù…Ø¹ØªÙ…Ø¯ Ù…Ù† JCI",
        about_float1_desc: "Ù…Ø¹Ø§ÙŠÙŠØ± Ø¯ÙˆÙ„ÙŠØ©",
        about_float2_title: "80+ Ø¯ÙˆÙ„Ø©",
        about_float2_desc: "Ù…Ø±Ø¶Ù‰ Ù…Ù† Ø§Ù„Ø¹Ø§Ù„Ù…",
        about_feat1_title: "Ù…Ø¹ØªÙ…Ø¯ Ù…Ù† JCI",
        about_feat1_desc: "Ø´Ù‡Ø§Ø¯Ø© Ø§Ù„Ù…Ø¹ÙŠØ§Ø± Ø§Ù„Ø°Ù‡Ø¨ÙŠ",
        about_feat2_title: "Ø±Ø¹Ø§ÙŠØ© 24/7",
        about_feat2_desc: "Ø®Ø¯Ù…Ø© Ø¹Ù„Ù‰ Ù…Ø¯Ø§Ø± Ø§Ù„Ø³Ø§Ø¹Ø©",
        about_feat3_title: "Ø§Ù†ØªØ´Ø§Ø± Ø¹Ø§Ù„Ù…ÙŠ",
        about_feat3_desc: "Ù…Ø±Ø¶Ù‰ Ù…Ù† 80+ Ø¯ÙˆÙ„Ø©",
        about_feat4_title: "Ø£Ø¬Ù†Ø­Ø© VIP",
        about_feat4_desc: "Ø¥Ù‚Ø§Ù…Ø© ÙØ§Ø®Ø±Ø©",
        services_tag: "Ø®Ø¨Ø±Ø§ØªÙ†Ø§",
        services_title: "Ø®Ø¯Ù…Ø§Øª Ø·Ø¨ÙŠØ© Ù…ØªÙ…ÙŠØ²Ø©",
        services_subtitle: "Ù…Ù† Ø§Ù„Ø¥Ø¬Ø±Ø§Ø¡Ø§Øª Ø§Ù„Ø¬Ø±Ø§Ø­ÙŠØ© Ø§Ù„Ù…ØªÙ‚Ø¯Ù…Ø© Ø¥Ù„Ù‰ Ø¨Ø±Ø§Ù…Ø¬ Ø§Ù„Ø¹Ø§ÙÙŠØ© Ø§Ù„Ù…Ø¬Ø¯Ø¯Ø©ØŒ Ù†Ù‚Ø¯Ù… Ø­Ù„ÙˆÙ„Ø§Ù‹ ØµØ­ÙŠØ© Ø´Ø§Ù…Ù„Ø© Ø¨ÙØ®Ø§Ù…Ø© Ù„Ø§ Ù…Ø«ÙŠÙ„ Ù„Ù‡Ø§.",
        service1_title: "Ø§Ù„Ø¬Ø±Ø§Ø­Ø© Ø§Ù„ØªØ¬Ù…ÙŠÙ„ÙŠØ©",
        service1_desc: "ØªØ¬Ù…ÙŠÙ„ Ø§Ù„Ø£Ù†ÙØŒ Ø´Ø¯ Ø§Ù„ÙˆØ¬Ù‡ØŒ Ø´ÙØ· Ø§Ù„Ø¯Ù‡ÙˆÙ†ØŒ ÙˆÙ†Ø­Øª Ø§Ù„Ø¬Ø³Ù… Ø¹Ù„Ù‰ ÙŠØ¯ Ø£Ø´Ù‡Ø± Ø¬Ø±Ø§Ø­ÙŠ Ø§Ù„ØªØ¬Ù…ÙŠÙ„ ÙÙŠ Ø§Ù„Ø¹Ø§Ù„Ù….",
        service2_title: "ØªÙ…ÙŠÙ‘Ø² Ø·Ø¨ Ø§Ù„Ø£Ø³Ù†Ø§Ù†",
        service2_desc: "Ø§Ø¨ØªØ³Ø§Ù…Ø© Ù‡ÙˆÙ„ÙŠÙˆÙˆØ¯ØŒ Ø²Ø±Ø§Ø¹Ø© Ø§Ù„Ø£Ø³Ù†Ø§Ù†ØŒ Ø§Ù„Ù‚Ø´ÙˆØ±ØŒ ÙˆØ§Ø³ØªØ¹Ø§Ø¯Ø© Ø§Ù„ÙÙ… Ø§Ù„ÙƒØ§Ù…Ù„ Ø¨Ù…ÙˆØ§Ø¯ Ù…ØªÙ…ÙŠØ²Ø© ÙˆØªØ®Ø·ÙŠØ· Ø±Ù‚Ù…ÙŠ.",
        service3_title: "Ø²Ø±Ø§Ø¹Ø© Ø§Ù„Ø´Ø¹Ø±",
        service3_desc: "ØªÙ‚Ù†ÙŠØ§Øª FUE Ùˆ DHI Ù„Ø²Ø±Ø§Ø¹Ø© Ø§Ù„Ø´Ø¹Ø± Ø¨Ø£Ø­Ø¯Ø« Ø§Ù„ØªÙ‚Ù†ÙŠØ§ØªØŒ Ù†ØªØ§Ø¦Ø¬ Ø·Ø¨ÙŠØ¹ÙŠØ© Ù…Ø¶Ù…ÙˆÙ†Ø© Ù…Ù† Ø¬Ø±Ø§Ø­ÙŠÙ† Ø®Ø¨Ø±Ø§Ø¡.",
        service4_title: "Ø¬Ø±Ø§Ø­Ø© Ø§Ù„Ø¹ÙŠÙˆÙ†",
        service4_desc: "Ø§Ù„Ù„ÙŠØ²ÙƒØŒ Ø¬Ø±Ø§Ø­Ø© Ø§Ù„Ù…ÙŠØ§Ù‡ Ø§Ù„Ø¨ÙŠØ¶Ø§Ø¡ØŒ ÙˆØ¹Ù„Ø§Ø¬Ø§Øª Ø§Ù„Ø¹ÙŠÙˆÙ† Ø§Ù„Ù…ØªÙ‚Ø¯Ù…Ø© Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… Ø£Ø­Ø¯Ø« ØªÙ‚Ù†ÙŠØ§Øª Ø§Ù„Ù„ÙŠØ²Ø±.",
        service5_title: "Ø¬Ø±Ø§Ø­Ø© Ø§Ù„Ø¹Ø¸Ø§Ù…",
        service5_desc: "Ø§Ø³ØªØ¨Ø¯Ø§Ù„ Ø§Ù„Ù…ÙØ§ØµÙ„ØŒ Ø¬Ø±Ø§Ø­Ø© Ø§Ù„Ø¹Ù…ÙˆØ¯ Ø§Ù„ÙÙ‚Ø±ÙŠØŒ Ø§Ù„Ø·Ø¨ Ø§Ù„Ø±ÙŠØ§Ø¶ÙŠØŒ ÙˆØ§Ù„Ø¹Ù„Ø§Ø¬ Ø§Ù„Ø·Ø¨ÙŠØ¹ÙŠ Ø¨Ù…Ø³Ø§Ø¹Ø¯Ø© Ø±ÙˆØ¨ÙˆØªÙŠØ© Ù…ØªØ·ÙˆØ±Ø©.",
        service6_title: "Ø§Ù„Ø¹Ø§ÙÙŠØ© ÙˆÙ…ÙƒØ§ÙØ­Ø© Ø§Ù„Ø´ÙŠØ®ÙˆØ®Ø©",
        service6_desc: "Ø§Ù„Ø¹Ù„Ø§Ø¬ Ø§Ù„ÙˆØ±ÙŠØ¯ÙŠØŒ Ø§Ù„Ø·Ø¨ Ø§Ù„ØªØ¬Ø¯ÙŠØ¯ÙŠØŒ Ø¹Ù„Ø§Ø¬Ø§Øª Ø§Ù„Ø®Ù„Ø§ÙŠØ§ Ø§Ù„Ø¬Ø°Ø¹ÙŠØ©ØŒ ÙˆØ¨Ø±Ø§Ù…Ø¬ Ù…ÙƒØ§ÙØ­Ø© Ø§Ù„Ø´ÙŠØ®ÙˆØ®Ø© Ø§Ù„Ù…Ø®ØµØµØ©.",
        service_link: "Ø§Ø¹Ø±Ù Ø§Ù„Ù…Ø²ÙŠØ¯ â†",
        service_popular: "Ø§Ù„Ø£ÙƒØ«Ø± Ø´Ø¹Ø¨ÙŠØ©",
        istanbul_tag: "Ù„Ù…Ø§Ø°Ø§ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„ØŸ",
        istanbul_title: "Ø§Ù„ÙˆØ¬Ù‡Ø© Ø§Ù„Ø·Ø¨ÙŠØ© Ø§Ù„Ø£ÙˆÙ„Ù‰ ÙÙŠ Ø§Ù„Ø¹Ø§Ù„Ù…",
        istanbul1_title: "Ù…ÙˆÙ‚Ø¹ Ø§Ø³ØªØ±Ø§ØªÙŠØ¬ÙŠ",
        istanbul1_desc: "Ø¹Ù†Ø¯ Ù…Ù„ØªÙ‚Ù‰ Ø£ÙˆØ±ÙˆØ¨Ø§ ÙˆØ¢Ø³ÙŠØ§ØŒ ÙŠÙ…ÙƒÙ† Ø§Ù„ÙˆØµÙˆÙ„ Ø¥Ù„Ù‰ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„ Ø®Ù„Ø§Ù„ 4 Ø³Ø§Ø¹Ø§Øª Ù…Ù† Ù…Ø¹Ø¸Ù… Ø§Ù„Ù…Ø¯Ù† Ø§Ù„ÙƒØ¨Ø±Ù‰ ÙÙŠ Ø§Ù„Ø¹Ø§Ù„Ù….",
        istanbul2_title: "Ù…ÙŠØ²Ø© Ø§Ù„ØªÙƒÙ„ÙØ©",
        istanbul2_desc: "ÙˆÙÙ‘Ø± Ø­ØªÙ‰ 70% Ù…Ù‚Ø§Ø±Ù†Ø© Ø¨Ø§Ù„ÙˆÙ„Ø§ÙŠØ§Øª Ø§Ù„Ù…ØªØ­Ø¯Ø© ÙˆØ£ÙˆØ±ÙˆØ¨Ø§ Ù…Ø¹ Ø§Ù„Ø­ØµÙˆÙ„ Ø¹Ù„Ù‰ Ù†ÙØ³ Ø¬ÙˆØ¯Ø© Ø§Ù„Ø±Ø¹Ø§ÙŠØ© ÙˆØ§Ù„ØªØ¬Ø±Ø¨Ø© Ø§Ù„Ù…ØªÙ…ÙŠØ²Ø©.",
        istanbul3_title: "ØªØ±Ø§Ø« ØºÙ†ÙŠ",
        istanbul3_desc: "Ø§Ø¬Ù…Ø¹ Ø¨ÙŠÙ† Ø±Ø­Ù„ØªÙƒ Ø§Ù„Ø·Ø¨ÙŠØ© ÙˆØ§Ø³ØªÙƒØ´Ø§Ù ÙˆØ§Ø­Ø¯Ø© Ù…Ù† Ø£Ø±ÙˆØ¹ Ù…Ø¯Ù† Ø§Ù„Ø¹Ø§Ù„Ù… ÙˆØ«Ù‚Ø§ÙØªÙ‡Ø§ Ø§Ù„Ø®Ø§Ù„Ø¯Ø©.",
        istanbul4_title: "Ù…Ø±Ø§ÙÙ‚ Ø¹Ø§Ù„Ù…ÙŠØ© Ø§Ù„Ù…Ø³ØªÙˆÙ‰",
        istanbul4_desc: "ØªØ­ØªÙ„ ØªØ±ÙƒÙŠØ§ Ù…Ø±ØªØ¨Ø© Ø¶Ù…Ù† Ø£ÙØ¶Ù„ 10 Ø¯ÙˆÙ„ Ø¹Ø§Ù„Ù…ÙŠØ§Ù‹ ÙÙŠ Ø§Ù„Ø¨Ù†ÙŠØ© Ø§Ù„ØªØ­ØªÙŠØ© Ø§Ù„ØµØ­ÙŠØ© ÙˆØ§Ù„Ø³ÙŠØ§Ø­Ø© Ø§Ù„Ø¹Ù„Ø§Ø¬ÙŠØ©.",
        doctors_tag: "ØªØ¹Ø±Ù‘Ù Ø¹Ù„Ù‰ ÙØ±ÙŠÙ‚Ù†Ø§",
        doctors_title: "Ù…ØªØ®ØµØµÙˆÙ† Ø°ÙˆÙˆ Ø´Ù‡Ø±Ø© Ø¹Ø§Ù„Ù…ÙŠØ©",
        doctors_subtitle: "ÙŠØ¬Ù„Ø¨ ÙØ±ÙŠÙ‚Ù†Ø§ Ø§Ù„Ù…ØªÙ…ÙŠØ² Ù…Ù† Ø§Ù„Ø£Ø·Ø¨Ø§Ø¡ Ø¹Ù‚ÙˆØ¯Ø§Ù‹ Ù…Ù† Ø§Ù„Ø®Ø¨Ø±Ø© ÙˆØ§Ù„Ø§Ø¹ØªØ±Ø§Ù Ø§Ù„Ø¯ÙˆÙ„ÙŠ Ù„ÙƒÙ„ ØªÙØ§Ø¹Ù„ Ù…Ø¹ Ø§Ù„Ù…Ø±Ø¶Ù‰.",
        doc1_spec: "Ø§Ù„Ø¬Ø±Ø§Ø­Ø© Ø§Ù„ØªØ¬Ù…ÙŠÙ„ÙŠØ© ÙˆØ§Ù„ØªØ±Ù…ÙŠÙ…ÙŠØ©",
        doc1_exp: "20+ Ø³Ù†Ø© Ø®Ø¨Ø±Ø© | Ø²Ù…Ø§Ù„Ø© Ù‡Ø§Ø±ÙØ§Ø±Ø¯",
        doc2_spec: "ØªØ¬Ù…ÙŠÙ„ Ø§Ù„Ø£Ø³Ù†Ø§Ù† ÙˆØ²Ø±Ø§Ø¹ØªÙ‡Ø§",
        doc2_exp: "15+ Ø³Ù†Ø© Ø®Ø¨Ø±Ø© | Ø®Ø±ÙŠØ¬ NYU",
        doc3_spec: "Ø²Ø±Ø§Ø¹Ø© Ø§Ù„Ø´Ø¹Ø± ÙˆØ§Ù„Ø£Ù…Ø±Ø§Ø¶ Ø§Ù„Ø¬Ù„Ø¯ÙŠØ©",
        doc3_exp: "18+ Ø³Ù†Ø© Ø®Ø¨Ø±Ø© | Ø¹Ø¶Ùˆ ISHRS",
        doc4_spec: "Ø·Ø¨ Ø§Ù„Ø¹ÙŠÙˆÙ† ÙˆØ¬Ø±Ø§Ø­Ø© Ø§Ù„Ù„ÙŠØ²Ø±",
        doc4_exp: "12+ Ø³Ù†Ø© Ø®Ø¨Ø±Ø© | Ø²Ù…Ø§Ù„Ø© ESCRS",
        testimonials_tag: "Ù‚ØµØµ Ø§Ù„Ù…Ø±Ø¶Ù‰",
        testimonials_title: "Ù…Ø§Ø°Ø§ ÙŠÙ‚ÙˆÙ„ Ù…Ø±Ø¶Ø§Ù†Ø§",
        test1_text: '"Ù…Ø³ØªÙˆÙ‰ Ø§Ù„Ø±Ø¹Ø§ÙŠØ© ÙˆØ§Ù„ÙØ®Ø§Ù…Ø© ÙÙŠ Ù…ÙŠØ¯ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„ ÙØ§Ù‚ ÙƒÙ„ ØªÙˆÙ‚Ø¹Ø§ØªÙŠ. Ù…Ù† Ø§Ù„Ø§Ø³ØªÙ‚Ø¨Ø§Ù„ ÙÙŠ Ø§Ù„Ù…Ø·Ø§Ø± Ø¥Ù„Ù‰ Ø§Ù„Ø¬Ù†Ø§Ø­ Ø§Ù„ÙØ§Ø®Ø±ØŒ ÙƒÙ„ ØªÙØµÙŠÙ„ ÙƒØ§Ù† Ù…Ø«Ø§Ù„ÙŠØ§Ù‹. ØªØ­ÙˆÙ„ÙŠ ÙÙŠ Ø·Ø¨ Ø§Ù„Ø£Ø³Ù†Ø§Ù† Ù„Ø§ ÙŠÙØµØ¯Ù‚!"',
        test1_origin: "Ù„Ù†Ø¯Ù†ØŒ Ø§Ù„Ù…Ù…Ù„ÙƒØ© Ø§Ù„Ù…ØªØ­Ø¯Ø© â€” Ù‚Ø´ÙˆØ± Ø§Ù„Ø£Ø³Ù†Ø§Ù†",
        test2_text: '"Ø£ÙØ¶Ù„ ØªØ¬Ø±Ø¨Ø© Ø·Ø¨ÙŠØ© ÙÙŠ Ø­ÙŠØ§ØªÙŠ. Ø§Ù„Ø£Ø·Ø¨Ø§Ø¡ Ù…Ø­ØªØ±ÙÙˆÙ† Ù„Ù„ØºØ§ÙŠØ© ÙˆØ§Ù„Ø±Ø¹Ø§ÙŠØ© ÙƒØ§Ù†Øª Ø§Ø³ØªØ«Ù†Ø§Ø¦ÙŠØ©. Ø£Ù†ØµØ­ Ø§Ù„Ø¬Ù…ÙŠØ¹ Ø¨Ø²ÙŠØ§Ø±Ø© Ù…ÙŠØ¯ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„."',
        test2_origin: "Ø¯Ø¨ÙŠØŒ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª â€” ØªØ¬Ù…ÙŠÙ„ Ø§Ù„Ø£Ù†Ù",
        test3_text: '"ØªØ¬Ø±Ø¨Ø© Ø±Ø§Ø¦Ø¹Ø©! Ù†ØªØ§Ø¦Ø¬ Ø²Ø±Ø§Ø¹Ø© Ø§Ù„Ø´Ø¹Ø± Ù…Ù…ØªØ§Ø²Ø©. Ø§Ù„Ø£Ø·Ø¨Ø§Ø¡ Ù…Ù‡ØªÙ…ÙˆÙ† Ø¬Ø¯Ø§Ù‹ ÙˆÙ…Ø­ØªØ±ÙÙˆÙ†. Ø£ÙˆØµÙŠ Ø§Ù„Ø¬Ù…ÙŠØ¹ Ø¨Ù…ÙŠØ¯ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„."',
        test3_origin: "Ø±ÙˆÙ…Ø§ØŒ Ø¥ÙŠØ·Ø§Ù„ÙŠØ§ â€” Ø²Ø±Ø§Ø¹Ø© Ø§Ù„Ø´Ø¹Ø±",
        process_tag: "Ø±Ø­Ù„ØªÙƒ",
        process_title: "Ø¹Ù…Ù„ÙŠØ© Ø¹Ù„Ø§Ø¬ Ø³Ù„Ø³Ø©",
        process1_title: "Ø§Ø³ØªØ´Ø§Ø±Ø© Ù…Ø¬Ø§Ù†ÙŠØ©",
        process1_desc: "Ø´Ø§Ø±Ùƒ Ø£Ù‡Ø¯Ø§ÙÙƒ ÙˆØ§Ø­ØµÙ„ Ø¹Ù„Ù‰ Ø®Ø·Ø© Ø¹Ù„Ø§Ø¬ Ù…Ø®ØµØµØ© Ø¨Ø£Ø³Ø¹Ø§Ø± Ø´ÙØ§ÙØ© Ù…Ù† Ù…ØªØ®ØµØµÙŠÙ†Ø§.",
        process2_title: "Ø§Ù„Ø³ÙØ± ÙˆØ§Ù„ÙˆØµÙˆÙ„",
        process2_desc: "Ù†ØªÙˆÙ„Ù‰ ÙƒÙ„ Ø´ÙŠØ¡ â€” Ù†Ù‚Ù„ VIP Ù…Ù† Ø§Ù„Ù…Ø·Ø§Ø±ØŒ Ø¥Ù‚Ø§Ù…Ø© ÙÙ†Ø¯Ù‚ÙŠØ© ÙØ§Ø®Ø±Ø©ØŒ ÙˆÙ…ØªØ±Ø¬Ù… Ø´Ø®ØµÙŠ.",
        process3_title: "Ø§Ù„Ø¹Ù„Ø§Ø¬",
        process3_desc: "Ø±Ø¹Ø§ÙŠØ© Ø·Ø¨ÙŠØ© Ø¹Ø§Ù„Ù…ÙŠØ© Ø§Ù„Ù…Ø³ØªÙˆÙ‰ ÙÙŠ Ù…Ø±ÙÙ‚Ù†Ø§ Ø§Ù„Ù…ØªØ·ÙˆØ± Ù…Ø¹ Ø¯Ø¹Ù… Ø´Ø§Ù…Ù„ Ø¨Ø¹Ø¯ Ø§Ù„Ø¹Ù…Ù„ÙŠØ©.",
        process4_title: "Ø§Ù„ØªØ¹Ø§ÙÙŠ ÙˆØ§Ù„Ù…ØªØ§Ø¨Ø¹Ø©",
        process4_desc: "ØªØ¹Ø§ÙÙŽ ÙÙŠ ÙØ®Ø§Ù…Ø© Ù…Ø¹ Ù…Ø±Ø§Ù‚Ø¨Ø© Ø·Ø¨ÙŠØ© Ø¹Ù„Ù‰ Ù…Ø¯Ø§Ø± Ø§Ù„Ø³Ø§Ø¹Ø© ÙˆØ±Ø¹Ø§ÙŠØ© Ù…ØªØ§Ø¨Ø¹Ø© Ù…Ø¯Ù‰ Ø§Ù„Ø­ÙŠØ§Ø© Ù…Ù† Ø£ÙŠ Ù…ÙƒØ§Ù† ÙÙŠ Ø§Ù„Ø¹Ø§Ù„Ù….",
        contact_tag: "ØªÙˆØ§ØµÙ„ Ù…Ø¹Ù†Ø§",
        contact_title: "Ø§Ø¨Ø¯Ø£ Ø±Ø­Ù„ØªÙƒ Ø§Ù„ÙŠÙˆÙ…",
        contact_text: "Ø§Ø­ØµÙ„ Ø¹Ù„Ù‰ Ø§Ø³ØªØ´Ø§Ø±Ø© Ù…Ø¬Ø§Ù†ÙŠØ© ÙˆØ®Ø·Ø© Ø¹Ù„Ø§Ø¬ Ù…Ø®ØµØµØ©. Ù…Ù†Ø³Ù‚Ùˆ Ø§Ù„Ù…Ø±Ø¶Ù‰ Ø§Ù„Ø¯ÙˆÙ„ÙŠÙˆÙ† Ù„Ø¯ÙŠÙ†Ø§ Ù…ØªØ§Ø­ÙˆÙ† Ø¹Ù„Ù‰ Ù…Ø¯Ø§Ø± Ø§Ù„Ø³Ø§Ø¹Ø©.",
        contact_phone_label: "Ø§Ù„Ù‡Ø§ØªÙ / ÙˆØ§ØªØ³Ø§Ø¨",
        contact_email_label: "Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ",
        contact_address_label: "Ø§Ù„Ø¹Ù†ÙˆØ§Ù†",
        contact_address: "Ù†ÙŠØ´Ø§Ù† ØªØ§Ø´ÙŠØŒ Ø´Ø§Ø±Ø¹ ØªØ´ÙÙŠÙƒÙŠØ© Ø±Ù‚Ù… 42ØŒ Ø´ÙŠØ´Ù„ÙŠØŒ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„",
        form_title: "Ø·Ù„Ø¨ Ø§Ø³ØªØ´Ø§Ø±Ø© Ù…Ø¬Ø§Ù†ÙŠØ©",
        form_name: "Ø§Ù„Ø§Ø³Ù… Ø§Ù„ÙƒØ§Ù…Ù„",
        form_email: "Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ",
        form_phone: "Ø§Ù„Ù‡Ø§ØªÙ / ÙˆØ§ØªØ³Ø§Ø¨",
        form_service: "Ø§Ù„Ø®Ø¯Ù…Ø© Ø§Ù„Ù…Ø·Ù„ÙˆØ¨Ø©",
        form_select: "Ø§Ø®ØªØ± Ø®Ø¯Ù…Ø©...",
        form_message: "Ø±Ø³Ø§Ù„ØªÙƒ",
        form_submit: "Ø¥Ø±Ø³Ø§Ù„ Ø§Ù„Ø·Ù„Ø¨",
        form_privacy: "ðŸ”’ Ø¨ÙŠØ§Ù†Ø§ØªÙƒ Ù…Ø´ÙØ±Ø© ÙˆÙ…Ø­Ù…ÙŠØ©. Ù†Ø­Ù† Ù†Ø­ØªØ±Ù… Ø®ØµÙˆØµÙŠØªÙƒ.",
        footer_desc: "Ù…Ø±ÙƒØ² Ø·Ø¨ÙŠ ÙØ§Ø®Ø± Ø¹Ø§Ù„Ù…ÙŠ Ø§Ù„Ù…Ø³ØªÙˆÙ‰ ÙÙŠ Ù‚Ù„Ø¨ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„ØŒ Ø­ÙŠØ« ÙŠÙ„ØªÙ‚ÙŠ Ø§Ù„Ø¹Ù„Ù… Ø§Ù„Ù…ØªØ·ÙˆØ± Ø¨Ø§Ù„Ø¶ÙŠØ§ÙØ© Ø§Ù„ØªÙŠ Ù„Ø§ Ù…Ø«ÙŠÙ„ Ù„Ù‡Ø§.",
        footer_services: "Ø§Ù„Ø®Ø¯Ù…Ø§Øª",
        footer_company: "Ø§Ù„Ø´Ø±ÙƒØ©",
        footer_contact: "Ø§ØªØµÙ„ Ø¨Ù†Ø§",
        footer_rights: "Ø¬Ù…ÙŠØ¹ Ø§Ù„Ø­Ù‚ÙˆÙ‚ Ù…Ø­ÙÙˆØ¸Ø©."
    }
};

let currentLang = 'en';

function setLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];
    if (!dict) return;

    // Set direction
    const html = document.documentElement;
    if (lang === 'ar') {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
        document.body.style.fontFamily = "'Noto Sans Arabic', 'Inter', sans-serif";
    } else if (lang === 'tr') {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'tr');
        document.body.style.fontFamily = "'Inter', sans-serif";
    } else {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'en');
        document.body.style.fontFamily = "'Inter', sans-serif";
    }

    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = dict[key];
            } else if (el.tagName === 'A' || el.tagName === 'BUTTON' || el.tagName === 'SPAN' || el.tagName === 'LABEL' || el.tagName === 'STRONG' || el.tagName === 'P' || el.tagName === 'H2' || el.tagName === 'H3' || el.tagName === 'H4' || el.tagName === 'OPTION') {
                // For buttons/links with SVG children, only update text content
                const svg = el.querySelector('svg');
                if (svg && el.querySelector('span')) {
                    el.querySelector('span').textContent = dict[key];
                } else if (!svg) {
                    el.textContent = dict[key];
                }
            } else {
                el.textContent = dict[key];
            }
        }
    });

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Update page title
    if (lang === 'ar') {
        document.title = 'Ù…ÙŠØ¯ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„ Ø¨Ø±ÙŠÙ…ÙŠÙˆÙ… | Ø§Ù„Ù…Ø±ÙƒØ² Ø§Ù„Ø·Ø¨ÙŠ Ø§Ù„ÙØ§Ø®Ø± ÙÙŠ Ø¥Ø³Ø·Ù†Ø¨ÙˆÙ„';
    } else if (lang === 'tr') {
        document.title = 'MedIstanbul Premium | Ä°stanbul\'da LÃ¼ks TÄ±p Merkezi';
    } else {
        document.title = 'MedIstanbul Premium | Luxury Medical Center in Istanbul';
    }
}

// ============================================
// HERO VIDEO MANAGEMENT
// ============================================
function initHeroVideo() {
    const video = document.querySelector('.hero-video');
    if (!video) return;

    // Respect prefers-reduced-motion: pause video and show static frame
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    function handleReducedMotion(mq) {
        if (mq.matches) {
            video.pause();
        } else {
            video.play().catch(() => {});
        }
    }

    handleReducedMotion(motionQuery);
    motionQuery.addEventListener('change', handleReducedMotion);

    // Pause video when tab is hidden, resume when visible
    document.addEventListener('visibilitychange', () => {
        if (motionQuery.matches) return; // Don't resume if reduced motion is on
        if (document.hidden) {
            video.pause();
        } else {
            video.play().catch(() => {});
        }
    });

    // Ensure autoplay starts (some browsers need a nudge)
    if (!motionQuery.matches) {
        video.play().catch(() => {});
    }
}

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out quad
            const ease = 1 - (1 - progress) * (1 - progress);
            const current = Math.floor(ease * target);

            if (target >= 1000) {
                counter.textContent = current.toLocaleString();
            } else {
                counter.textContent = current;
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                if (target >= 1000) {
                    counter.textContent = target.toLocaleString() + '+';
                } else if (target === 50 || target === 25) {
                    counter.textContent = target + '+';
                } else {
                    counter.textContent = target;
                }
            }
        }

        requestAnimationFrame(update);
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    // Add animate-on-scroll to sections
    const animElements = document.querySelectorAll(
        '.about-grid, .service-card, .istanbul-card, .doctor-card, .testimonial-card, .process-step, .contact-grid, .section-header'
    );

    animElements.forEach(el => {
        el.classList.add('animate-on-scroll');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // If this is the hero stats area, animate counters
                if (entry.target.closest('#hero')) {
                    animateCounters();
                }
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animElements.forEach(el => observer.observe(el));

    // Also observe hero stats separately
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateCounters();
                statsObserver.disconnect();
            }
        }, { threshold: 0.5 });
        statsObserver.observe(heroStats);
    }
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });

    // Mobile toggle
    const toggle = document.getElementById('mobileToggle');
    const menu = document.getElementById('mobileMenu');

    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            menu.classList.toggle('open');
            toggle.classList.toggle('active');
        });

        // Close menu on link click
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('open');
                toggle.classList.remove('active');
            });
        });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = navbar.offsetHeight + 20;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
}

// ============================================
// FORM HANDLING
// ============================================
function initForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const submitBtn = form.querySelector('.form-submit');
        const originalText = submitBtn.textContent;

        // Simulate submission
        submitBtn.textContent = currentLang === 'ar' ? 'Ø¬Ø§Ø±ÙŠ Ø§Ù„Ø¥Ø±Ø³Ø§Ù„...' : currentLang === 'tr' ? 'GÃ¶nderiliyor...' : 'Sending...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        setTimeout(() => {
            submitBtn.textContent = currentLang === 'ar' ? 'âœ“ ØªÙ… Ø§Ù„Ø¥Ø±Ø³Ø§Ù„ Ø¨Ù†Ø¬Ø§Ø­!' : currentLang === 'tr' ? 'âœ“ BaÅŸarÄ±yla GÃ¶nderildi!' : 'âœ“ Sent Successfully!';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.background = '';
                form.reset();
            }, 3000);
        }, 1500);
    });
}

// ============================================
// PRELOADER
// ============================================
function initPreloader() {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const preloader = document.getElementById('preloader');
            if (preloader) {
                preloader.classList.add('hidden');
            }
        }, 2200);
    });
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initHeroVideo();
    initNavbar();
    initScrollAnimations();
    initForm();

    // Language switcher
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            setLanguage(btn.getAttribute('data-lang'));
        });
    });

    // Set initial language
    setLanguage('en');
});
