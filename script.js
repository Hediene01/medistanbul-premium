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
        hero_badge: "★ #1 Luxury Medical Center in Istanbul",
        hero_title_1: "Where Science Meets",
        hero_title_2: "Luxury & Excellence",
        hero_desc: "Experience world-class medical care in the heart of Istanbul. Advanced technology, renowned specialists, and the finest hospitality — all in one destination.",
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
        service_link: "Learn More →",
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
        test1_origin: "London, UK — Dental Veneers",
        test2_text: '"أفضل تجربة طبية في حياتي. الأطباء محترفون للغاية والرعاية كانت استثنائية. أنصح الجميع بزيارة ميد إسطنبول."',
        test2_origin: "Dubai, UAE — Rhinoplasty",
        test3_text: '"Harika bir deneyimdi! Saç ekimi sonuçlarım mükemmel. Doktorlar çok ilgili ve profesyonel. MedIstanbul\'u herkese tavsiye ederim."',
        test3_origin: "Rome, Italy — Hair Transplant",
        process_tag: "Your Journey",
        process_title: "Seamless Treatment Process",
        process1_title: "Free Consultation",
        process1_desc: "Share your goals and receive a personalized treatment plan with transparent pricing from our specialists.",
        process2_title: "Travel & Arrival",
        process2_desc: "We handle everything — VIP airport transfer, luxury hotel accommodation, and personal translator.",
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
        contact_address: "Nişantaşı, Teşvikiye Cad. No:42, Şişli, Istanbul",
        form_title: "Free Consultation Request",
        form_name: "Full Name",
        form_email: "Email",
        form_phone: "Phone / WhatsApp",
        form_service: "Service of Interest",
        form_select: "Select a service...",
        form_message: "Your Message",
        form_submit: "Send Request",
        form_privacy: "🔒 Your data is encrypted and protected. We respect your privacy.",
        footer_desc: "World-class luxury medical center in the heart of Istanbul, where cutting-edge science meets unparalleled hospitality.",
        footer_services: "Services",
        footer_company: "Company",
        footer_contact: "Contact",
        footer_rights: "All rights reserved."
    },
    tr: {
        nav_about: "Hakkımızda",
        nav_services: "Hizmetler",
        nav_doctors: "Doktorlarımız",
        nav_testimonials: "Hasta Yorumları",
        nav_contact: "İletişim",
        nav_cta: "Randevu Al",
        hero_badge: "★ İstanbul'un 1 Numaralı Lüks Tıp Merkezi",
        hero_title_1: "Bilimin Lüks ile",
        hero_title_2: "Buluştuğu Nokta",
        hero_desc: "İstanbul'un kalbinde dünya standartlarında tıbbi bakım deneyimi yaşayın. İleri teknoloji, ünlü uzmanlar ve en iyi misafirperverlik — hepsi tek bir destinasyonda.",
        hero_cta1: "Hizmetleri Keşfet",
        hero_cta2: "Ücretsiz Danışma",
        stat_patients: "Mutlu Hasta",
        stat_doctors: "Uzman Doktor",
        stat_years: "Yıllık Deneyim",
        stat_satisfaction: "Hasta Memnuniyeti",
        about_tag: "MedIstanbul Hakkında",
        about_title: "Doğu ile Batının Buluşma Noktasında Sağlığı Yeniden Tanımlıyoruz",
        about_text1: "İstanbul'un canlı kalbinde yer alan MedIstanbul Premium, son teknolojiyi Türk misafirperverliğinin sıcaklığıyla harmanlayarak tıbbi mükemmelliğin simgesi olarak öne çıkıyor.",
        about_text2: "Son teknoloji tesisimiz, en yeni tıbbi ekipmanları, Boğaz manzaralı özel süitleri ve 15'ten fazla dilde hizmet veren özel uluslararası hasta koordinasyon ekibini barındırıyor.",
        about_float1_title: "JCI Akrediteli",
        about_float1_desc: "Uluslararası Standart",
        about_float2_title: "80+ Ülke",
        about_float2_desc: "Küresel Hastalar",
        about_feat1_title: "JCI Akrediteli",
        about_feat1_desc: "Altın standart sertifika",
        about_feat2_title: "7/24 Bakım",
        about_feat2_desc: "Kesintisiz hizmet",
        about_feat3_title: "Küresel Erişim",
        about_feat3_desc: "80+ ülkeden hastalar",
        about_feat4_title: "VIP Süitler",
        about_feat4_desc: "Lüks konaklama",
        services_tag: "Uzmanlığımız",
        services_title: "Premium Tıbbi Hizmetler",
        services_subtitle: "İleri cerrahi prosedürlerden gençleştirme wellness programlarına kadar, eşsiz lüksle kapsamlı sağlık çözümleri sunuyoruz.",
        service1_title: "Estetik Cerrahi",
        service1_desc: "Burun estetiği, yüz germe, liposuction ve vücut şekillendirme dünyaca ünlü plastik cerrahlar tarafından gerçekleştirilir.",
        service2_title: "Diş Mükemmelliği",
        service2_desc: "Hollywood Gülüşü, diş implantları, lamineler ve premium malzemeler ile tam ağız restorasyonu.",
        service3_title: "Saç Ekimi",
        service3_desc: "En son teknolojiyle FUE and DHI saç ekimi teknikleri, uzman cerrahlar tarafından garantili doğal sonuçlar.",
        service4_title: "Göz Cerrahisi",
        service4_desc: "LASIK, katarakt ameliyatı ve son teknoloji lazer teknolojisi ile ileri oftalmik tedaviler.",
        service5_title: "Orthopedics",
        service5_desc: "Eklem protezi, omurga cerrahisi, spor hekimliği ve son teknoloji robotik destekli fizik tedavi.",
        service6_title: "Wellness & Anti-Aging",
        service6_desc: "IV terapi, rejeneratif tıp, kök hücre tedavileri ve kişiselleştirilmiş anti-aging programları.",
        service_link: "Daha Fazla →",
        service_popular: "En Popüler",
        istanbul_tag: "Neden İstanbul?",
        istanbul_title: "Dünyanın Premier Medikal Destinasyonu",
        istanbul1_title: "Stratejik Konum",
        istanbul1_desc: "Avrupa ile Asya'nın kavşağında, İstanbul dünyanın çoğu büyük şehrinden 4 saat içinde erişilebilir.",
        istanbul2_title: "Maliyet Advantage",
        istanbul2_desc: "ABD ve Avrupa ile karşılaştırıldığında %70'e kadar tasarruf edin, aynı kalitede bakım ve premium deneyim alın.",
        istanbul3_title: "Zengin Miras",
        istanbul3_desc: "Tıbbi yolculuğunuzu dünyanın en muhteşem şehirlerinden birini ve zamansız kültürünü keşfetmekle birleştirin.",
        istanbul4_title: "Dünya Standartında Tesisler",
        istanbul4_desc: "Türkiye, sağlık altyapısı ve medikal turizm için küresel olarak ilk 10 ülke arasında yer almaktadır.",
        doctors_tag: "Ekibimizle Tanışın",
        doctors_title: "Dünyaca Ünlü Uzmanlar",
        doctors_subtitle: "Seçkin hekim kadromuz, her hasta etkileşimine onlarca yıllık deneyim ve uluslararası tanınırlık getiriyor.",
        doc1_spec: "Estetik & Rekonstrüktif Cerrahi",
        doc1_exp: "20+ Yıl Deneyim | Harvard Fellow",
        doc2_spec: "Diş Estetiği & İmplantoloji",
        doc2_exp: "15+ Yıl Deneyim | NYU Mezunu",
        doc3_spec: "Saç Ekimi & Dermatoloji",
        doc3_exp: "18+ Yıl Deneyim | ISHRS Üyesi",
        doc4_spec: "Oftalmoloji & Lazer Cerrahisi",
        doc4_exp: "12+ Yıl Deneyim | ESCRS Fellow",
        testimonials_tag: "Hasta Hikayeleri",
        testimonials_title: "Hastalarımız Ne Diyor",
        test1_text: '"MedIstanbul\'daki bakım ve lüks seviyesi tüm beklentilerimi aştı. Havaalanından karşılamadan VIP süite kadar her detay mükemmeldi. Diş dönüşümüm inanılmaz!"',
        test1_origin: "Londra, İngiltere — Diş Lamineleri",
        test2_text: '"Hayatımdaki en iyi tıbbi deneyim. Doktorlar son derece profesyonel ve bakım olağanüstüydü. Herkese MedIstanbul\'u ziyaret etmelerini tavsiye ediyorum."',
        test2_origin: "Dubai, BAE — Burun Estetiği",
        test3_text: '"Harika bir deneyimdi! Saç ekimi sonuçlarım mükemmel. Doktorlar çok ilgili ve profesyonel. MedIstanbul\'u herkese tavsiye ederim."',
        test3_origin: "Roma, İtalya — Saç Ekimi",
        process_tag: "Yolculuğunuz",
        process_title: "Kusursuz Tedavi Süreci",
        process1_title: "Ücretsiz Danışma",
        process1_desc: "Hedeflerinizi paylaşın ve uzmanlarımızdan şeffaf fiyatlandırma ile kişiselleştirilmiş tedavi planı alın.",
        process2_title: "Seyahat & Varış",
        process2_desc: "Her şeyi biz hallederiz — VIP havaalanı transferi, lüks otel konaklaması ve kişisel tercüman.",
        process3_title: "Tedavi",
        process3_desc: "Son teknoloji tesisimizde kapsamlı ameliyat sonrası destekle dünya standartlarında tıbbi bakım.",
        process4_title: "İyileşme & Takip",
        process4_desc: "7/24 tıbbi izleme ve dünyanın her yerinden ömür boyu takip bakımı ile lüks içinde iyileşin.",
        contact_tag: "İletişime Geçin",
        contact_title: "Yolculuğunuza Bugün Başlayın",
        contact_text: "Ücretsiz danışma ve kişiselleştirilmiş tedavi planı alın. Uluslararası hasta koordinatörlerimiz 7/24 hizmetinizde.",
        contact_phone_label: "Telefon / WhatsApp",
        contact_email_label: "E-posta",
        contact_address_label: "Adres",
        contact_address: "Nişantaşı, Teşvikiye Cad. No:42, Şişli, İstanbul",
        form_title: "Ücretsiz Danışma Talebi",
        form_name: "Ad Soyad",
        form_email: "E-posta",
        form_phone: "Telefon / WhatsApp",
        form_service: "İlgilenilen Hizmet",
        form_select: "Bir hizmet seçin...",
        form_message: "Mesajınız",
        form_submit: "Talep Gönder",
        form_privacy: "🔒 Verileriniz şifreli ve korunmaktadır. Gizliliğinize saygı duyuyoruz.",
        footer_desc: "İstanbul'un kalbinde, son teknoloji bilimin eşsiz misafirperverlikle buluştuğu dünya standartlarında lüks tıp merkezi.",
        footer_services: "Hizmetler",
        footer_company: "Kurumsal",
        footer_contact: "İletişim",
        footer_rights: "Tüm hakları saklıdır."
    },
    ar: {
        nav_about: "من نحن",
        nav_services: "خدماتنا",
        nav_doctors: "أطباؤنا",
        nav_testimonials: "آراء المرضى",
        nav_contact: "اتصل بنا",
        nav_cta: "احجز الآن",
        hero_badge: "★ المركز الطبي الفاخر الأول في إسطنبول",
        hero_title_1: "حيث يلتقي العلم",
        hero_title_2: "بالفخامة والتميز",
        hero_desc: "عش تجربة رعاية طبية عالمية المستوى في قلب إسطنبول. تقنيات متقدمة، أطباء مشهورون، وأرقى ضيافة — كل ذلك في وجهة واحدة.",
        hero_cta1: "اكتشف خدماتنا",
        hero_cta2: "استشارة مجانية",
        stat_patients: "مريض سعيد",
        stat_doctors: "طبيب خبير",
        stat_years: "سنوات من التميز",
        stat_satisfaction: "رضا المرضى",
        about_tag: "عن ميد إسطنبول",
        about_title: "إعادة تعريف الرعاية الصحية عند ملتقى الشرق والغرب",
        about_text1: "يقع ميد إسطنبول بريميوم في قلب إسطنبول النابض بالحياة، ويقف كمنارة للتميز الطبي، يمزج بين أحدث التقنيات ودفء الضيافة التركية.",
        about_text2: "يضم مرفقنا المتطور أحدث المعدات الطبية، وأجنحة خاصة تطل على البوسفور، وفريقاً مخصصاً لتنسيق شؤون المرضى الدوليين يتحدث أكثر من 15 لغة.",
        about_float1_title: "معتمد من JCI",
        about_float1_desc: "معايير دولية",
        about_float2_title: "80+ دولة",
        about_float2_desc: "مرضى من العالم",
        about_feat1_title: "معتمد من JCI",
        about_feat1_desc: "شهادة المعيار الذهبي",
        about_feat2_title: "رعاية 24/7",
        about_feat2_desc: "خدمة على مدار الساعة",
        about_feat3_title: "انتشار عالمي",
        about_feat3_desc: "مرضى من 80+ دولة",
        about_feat4_title: "أجنحة VIP",
        about_feat4_desc: "إقامة فاخرة",
        services_tag: "خبراتنا",
        services_title: "خدمات طبية متميزة",
        services_subtitle: "من الإجراءات الجراحية المتقدمة إلى برامج العافية المجددة، نقدم حلولاً صحية شاملة بفخامة لا مثيل لها.",
        service1_title: "الجراحة التجميلية",
        service1_desc: "تجميل الأنف، شد الوجه، شفط الدهون، ونحت الجسم على يد أشهر جراحي التجميل في العالم.",
        service2_title: "تميز طب الأسنان",
        service2_desc: "ابتسامة هوليوود، زراعة الأسنان، القشور، واستعادة الفم الكامل بمواد متميزة وتخطيط رقمي.",
        service3_title: "زراعة الشعر",
        service3_desc: "تقنيات FUE و DHI لزراعة الشعر بأحدث التقنيات، نتائج طبيعية مضمونة من جراحين خبراء.",
        service4_title: "جراحة العيون",
        service4_desc: "الليزك، جراحة المياه البيضاء، وعلاجات العيون المتقدمة باستخدام أحدث تقنيات الليزر.",
        service5_title: "جراحة العظام",
        service5_desc: "استبدال المفاصل، جراحة العمود الفقري، الطب الرياضي، والعلاج الطبيعي بمساعدة روبوتية متطورة.",
        service6_title: "العافية ومكافحة الشيخوخة",
        service6_desc: "العلاج الوريدي، الطب التجديدي، علاجات الخلايا الجذعية، وبرامج مكافحة الشيخوخة المخصصة.",
        service_link: "اعرف المزيد ←",
        service_popular: "الأكثر شعبية",
        istanbul_tag: "لماذا إسطنبول؟",
        istanbul_title: "الوجهة الطبية الأولى في العالم",
        istanbul1_title: "موقع استراتيجي",
        istanbul1_desc: "عند ملتقى أوروبا وآسيا، يمكن الوصول إلى إسطنبول خلال 4 ساعات من معظم المدن الكبرى في العالم.",
        istanbul2_title: "ميزة التكلفة",
        istanbul2_desc: "وفّر حتى 70% مقارنة بالولايات المتحدة وأوروبا مع الحصول على نفس جودة الرعاية والتجربة المتميزة.",
        istanbul3_title: "تراث غني",
        istanbul3_desc: "اجمع بين رحلتك الطبية واستكشاف واحدة من أروع مدن العالم وثقافتها الخالدة.",
        istanbul4_title: "مرافق عالمية المستوى",
        istanbul4_desc: "تحتل تركيا مرتبة ضمن أفضل 10 دول عالمياً في البنية التحتية الصحية والسياحة العلاجية.",
        doctors_tag: "تعرّف على فريقنا",
        doctors_title: "متخصصون ذوو شهرة عالمية",
        doctors_subtitle: "يجلب فريقنا المتميز من الأطباء عقوداً من الخبرة والاعتراف الدولي لكل تفاعل مع المرضى.",
        doc1_spec: "الجراحة التجميلية والترميمية",
        doc1_exp: "20+ سنة خبرة | زمالة هارفارد",
        doc2_spec: "تجميل الأسنان وزراعتها",
        doc2_exp: "15+ سنة خبرة | خريج NYU",
        doc3_spec: "زراعة الشعر والأمراض الجلدية",
        doc3_exp: "18+ سنة خبرة | عضو ISHRS",
        doc4_spec: "طب العيون وجراحة الليزر",
        doc4_exp: "12+ سنة خبرة | زمالة ESCRS",
        testimonials_tag: "قصص المرضى",
        testimonials_title: "ماذا يقول مرضانا",
        test1_text: '"تجاوز مستوى الرعاية والفخامة في ميد إسطنبول كل توقعاتي. من الاستقبال في المطار إلى جناح VIP، كان كل تفصيل مثالياً. تحول أسناني مذهل!"',
        test1_origin: "لندن، المملكة المتحدة — قشور الأسنان",
        test2_text: '"أفضل تجربة طبية في حياتي. الأطباء محترفون للغاية والرعاية كانت استثنائية. أنصح الجميع بزيارة ميد إسطنبول."',
        test2_origin: "دبي، الإمارات العربية المتحدة — تجميل الأنف",
        test3_text: '"كانت تجربة رائعة! نتائج زراعة الشعر لدي ممتازة. الأطباء مهتمون للغاية ومحترفون. أنصح الجميع بميد إسطنبول."',
        test3_origin: "روما، إيطاليا — زراعة الشعر",
        process_tag: "رحلتك",
        process_title: "عملية علاجية سلسة",
        process1_title: "استشارة مجانية",
        process1_desc: "شارك أهدافك واحصل على خطة علاجية مخصصة مع تسعير شفاف من خبرائنا.",
        process2_title: "السفر والوصول",
        process2_desc: "نحن نتولى كل شيء — VIP airport transfer، لأسرة فندق فاخر، ومترجم شخصي.",
        process3_title: "العلاج",
        process3_desc: "رعاية طبية عالمية المستوى في مرفقنا المتطور مع دعم شامل بعد العملية الجراحية.",
        process4_title: "التعافي والمتابعة",
        process4_desc: "تعافى في فخامة مع مراقبة طبية 24/7 ومتابعة مدى الحياة من أي مكان في العالم.",
        contact_tag: "تواصل معنا",
        contact_title: "ابدأ رحلتك اليوم",
        contact_text: "احسب استشارة مجانية وخطة علاج مخصصة. منسقو المرضى الدوليون لدينا متاحون 24/7.",
        contact_phone_label: "الهاتف / واتساب",
        contact_email_label: "البريد الإلكتروني",
        contact_address_label: "العنوان",
        contact_address: "نيشانتاشي، شارع تشويقية رقم 42، شيشلي، إسطنبول",
        form_title: "طلب استشارة مجانية",
        form_name: "الاسم الكامل",
        form_email: "البريد الإلكتروني",
        form_phone: "الهاتف / واتساب",
        form_service: "الخدمة المطلوبة",
        form_select: "اختر خدمة...",
        form_message: "رسالتك",
        form_submit: "إرسال الطلب",
        form_privacy: "🔒 بياناتك مشفرة ومحمية. نحن نحترم خصوصيتك.",
        footer_desc: "مركز طبي فاخر عالمي المستوى في قلب إسطنبول، حيث يلتقي العلم الحديث بالضيافة التي لا مثيل لها.",
        footer_services: "الخدمات",
        footer_company: "الشركة",
        footer_contact: "الاتصال",
        footer_rights: "جميع الحقوق محفوظة."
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
        document.title = 'ميد إسطنبول بريميوم | المركز الطبي الفاخر في إسطنبول';
    } else if (lang === 'tr') {
        document.title = 'MedIstanbul Premium | İstanbul\'da Lüks Tıp Merkezi';
    } else {
        document.title = 'MedIstanbul Premium | Luxury Medical Center in Istanbul';
    }
}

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
        submitBtn.textContent = currentLang === 'ar' ? 'جاري الإرسال...' : currentLang === 'tr' ? 'Gönderiliyor...' : 'Sending...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        setTimeout(() => {
            submitBtn.textContent = currentLang === 'ar' ? '✓ تم الإرسال بنجاح!' : currentLang === 'tr' ? '✓ Başarıyla Gönderildi!' : '✓ Sent Successfully!';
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
