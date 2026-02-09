// =========================
// Mobile Menu Toggle
// =========================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

mobileMenuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  mobileMenuBtn.innerHTML = navMenu.classList.contains('active')
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// =========================
// i18n FULL (AR / EN / DE)
// =========================
const I18N = {
  ar: {
    page_title: "عيادة عرب الطبية - حجز المواعيد أونلاين",
    page_desc: "عيادة طبية متخصصة تقدم خدمات صحية عالية الجودة. احجز موعدك أونلاين بسهولة وسرعة. فريق طبي متخصص وخدمة ممتازة.",

    og_title: "عيادة عرب الطبية - حجز المواعيد أونلاين",
    og_desc: "احجز موعدك أونلاين في عيادتنا بسهولة وسرعة. فريق طبي متخصص وخدمة ممتازة.",

    clinic_name: "عيادة عرب",
    nav_home: "الرئيسية",
    nav_services: "الخدمات",
    nav_doctors: "الأطباء",
    nav_booking: "حجز موعد",
    nav_contact: "اتصل بنا",

    hero_title: "رعاية صحية متميزة لحياة أفضل",
    hero_subtitle: "نقدم في عيادة عرب خدمات طبية عالية الجودة باستخدام أحدث التقنيات الطبية. فريقنا الطبي المتخصص جاهز لتقديم الرعاية الصحية المثالية لك ولعائلتك.",
    hero_btn_book: "احجز موعد الآن",
    hero_btn_services: "خدماتنا",

    services_title: "خدماتنا الطبية",
    s1_title: "فحص طبي شامل",
    s1_desc: "فحوصات طبية شاملة لتقييم الحالة الصحية العامة والكشف المبكر عن الأمراض.",
    s2_title: "أمراض القلب",
    s2_desc: "تشخيص وعلاج أمراض القلب والشرايين مع متابعة منتظمة للحالة الصحية.",
    s3_title: "طب الأعصاب",
    s3_desc: "تشخيص وعلاج أمراض الجهاز العصبي بمختلف أنواعها وأعراضها.",
    s4_title: "جراحة العظام",
    s4_desc: "علاج إصابات وكسور العظام والمفاصل بمهارة عالية وتقنيات حديثة.",
    s5_title: "فحص العيون",
    s5_desc: "فحص النظر الشامل وعلاج أمراض العيون المختلفة باستخدام أحدث الأجهزة.",
    s6_title: "طب الأسنان",
    s6_desc: "خدمات طب الأسنان الشاملة من تنظيف وعلاج وتقويم وزراعة الأسنان.",

    booking_title: "حجز موعد أونلاين",
    booking_desc: "يمكنك حجز موعد بسهولة وسرعة من خلال تعبئة النموذج التالي. سنقوم بالتواصل معك لتأكيد الموعد خلال 24 ساعة.",

    lbl_name: "الاسم الكامل",
    ph_name: "أدخل اسمك الكامل",

    lbl_phone: "رقم الهاتف",
    ph_phone: "أدخل رقم هاتفك",

    lbl_email: "البريد الإلكتروني",
    ph_email: "أدخل بريدك الإلكتروني",

    lbl_date: "التاريخ المفضل",

    lbl_doctor: "اختر الطبيب",
    doctor_choose: "اختر الطبيب",
    doctor_1: "د. أحمد محمد - أمراض القلب",
    doctor_2: "د. سارة علي - طب الأعصاب",
    doctor_3: "د. خالد حسن - جراحة العظام",
    doctor_4: "د. لمياء كمال - طب العيون",
    doctor_5: "د. عمر رضا - طب الأسنان",

    lbl_time: "الوقت المفضل",
    time_choose: "اختر الوقت",
    time_1: "9:00 ص - 10:00 ص",
    time_2: "10:00 ص - 11:00 ص",
    time_3: "11:00 ص - 12:00 م",
    time_4: "1:00 م - 2:00 م",
    time_5: "2:00 م - 3:00 م",
    time_6: "4:00 م - 5:00 م",

    lbl_notes: "ملاحظات إضافية (اختياري)",
    ph_notes: "أي معلومات إضافية تود إضافتها...",

    btn_submit: "تأكيد الحجز",

    doctors_title: "فريقنا الطبي",
    d1_name: "د. أحمد محمد",
    d1_spec: "أمراض القلب",
    d1_desc: "خبرة 15 سنة في تشخيص وعلاج أمراض القلب والشرايين. حاصل على شهادات متخصصة من جامعات أوروبية.",

    d2_name: "د. سارة علي",
    d2_spec: "طب الأعصاب",
    d2_desc: "تخصص دقيق في أمراض الجهاز العصبي. لها أبحاث منشورة في مجلات طبية عالمية مرموقة.",

    d3_name: "د. خالد حسن",
    d3_spec: "جراحة العظام",
    d3_desc: "خبير في جراحات العظام والمفاصل باستخدام أحدث التقنيات الجراحية والمنظار.",

    contact_title: "اتصل بنا",
    contact_address_title: "العنوان",
    contact_address_value: "شارع العليا، الرياض، المملكة العربية السعودية",

    contact_phone_title: "رقم الهاتف",
    contact_phone_value: "+966 11 123 4567",

    contact_email_title: "البريد الإلكتروني",
    contact_email_value: "info@alrifai-clinic.com",

    contact_hours_title: "ساعات العمل",
    contact_hours_value1: "السبت - الخميس: 8:00 ص - 10:00 م",
    contact_hours_value2: "الجمعة: 4:00 م - 10:00 م",

    map_label: "خريطة موقع العيادة",

    footer_about_title: "عن العيادة",
    footer_about_text: "عيادة عرب تقدم خدمات طبية متكاملة بمستوى عال من الجودة والاحترافية. نلتزم بتقديم رعاية صحية شاملة لجميع المرضى باستخدام أحدث التقنيات الطبية.",

    footer_links_title: "روابط سريعة",
    footer_link_home: "الرئيسية",
    footer_link_services: "الخدمات",
    footer_link_doctors: "الأطباء",
    footer_link_booking: "حجز موعد",
    footer_link_contact: "اتصل بنا",

    footer_follow_title: "تابعنا",

    copyright: "© 2023 عيادة عرب الطبية. جميع الحقوق محفوظة.",

    modal_title: "تم الحجز بنجاح!",
    modal_text: "شكراً لحجز موعد في عيادة عرب. سنقوم بالتواصل معك خلال 24 ساعة لتأكيد الموعد.",
    modal_ok: "موافق"
  },

  en: {
    page_title: "Arab Medical Clinic - Online Booking",
    page_desc: "A specialized medical clinic offering high-quality healthcare. Book your appointment online easily and quickly.",

    og_title: "Arab Medical Clinic - Online Booking",
    og_desc: "Book your appointment online easily and quickly. Professional medical team and excellent service.",

    clinic_name: "Arab Clinic",
    nav_home: "Home",
    nav_services: "Services",
    nav_doctors: "Doctors",
    nav_booking: "Book Appointment",
    nav_contact: "Contact",

    hero_title: "Exceptional healthcare for a better life",
    hero_subtitle: "At Arab Clinic, we provide high-quality medical services using modern technologies. Our professional team is ready to support you and your family.",
    hero_btn_book: "Book Now",
    hero_btn_services: "Our Services",

    services_title: "Our Medical Services",
    s1_title: "Full Medical Checkup",
    s1_desc: "Comprehensive checkups to assess overall health and detect issues early.",
    s2_title: "Cardiology",
    s2_desc: "Diagnosis and treatment of heart and vascular diseases with regular follow-up.",
    s3_title: "Neurology",
    s3_desc: "Diagnosis and treatment of nervous system disorders with expert care.",
    s4_title: "Orthopedic Surgery",
    s4_desc: "Treatment of bone and joint injuries using modern surgical techniques.",
    s5_title: "Eye Examination",
    s5_desc: "Complete eye exams and treatment using advanced medical equipment.",
    s6_title: "Dentistry",
    s6_desc: "Complete dental services: cleaning, fillings, braces, and implants.",

    booking_title: "Online Appointment Booking",
    booking_desc: "Book your appointment quickly by filling out the form below. We will contact you within 24 hours to confirm.",

    lbl_name: "Full Name",
    ph_name: "Enter your full name",

    lbl_phone: "Phone Number",
    ph_phone: "Enter your phone number",

    lbl_email: "Email Address",
    ph_email: "Enter your email",

    lbl_date: "Preferred Date",

    lbl_doctor: "Choose Doctor",
    doctor_choose: "Choose a doctor",
    doctor_1: "Dr. Ahmad Mohammad - Cardiology",
    doctor_2: "Dr. Sarah Ali - Neurology",
    doctor_3: "Dr. Khaled Hassan - Orthopedics",
    doctor_4: "Dr. Lamyaa Kamal - Ophthalmology",
    doctor_5: "Dr. Omar Reda - Dentistry",

    lbl_time: "Preferred Time",
    time_choose: "Choose time",
    time_1: "9:00 AM - 10:00 AM",
    time_2: "10:00 AM - 11:00 AM",
    time_3: "11:00 AM - 12:00 PM",
    time_4: "1:00 PM - 2:00 PM",
    time_5: "2:00 PM - 3:00 PM",
    time_6: "4:00 PM - 5:00 PM",

    lbl_notes: "Additional Notes (optional)",
    ph_notes: "Any additional notes...",

    btn_submit: "Confirm Booking",

    doctors_title: "Our Medical Team",
    d1_name: "Dr. Ahmad Mohammad",
    d1_spec: "Cardiology",
    d1_desc: "15 years of experience in diagnosing and treating heart diseases. Certified by European medical institutions.",

    d2_name: "Dr. Sarah Ali",
    d2_spec: "Neurology",
    d2_desc: "Specialized in nervous system disorders. Published research in leading medical journals.",

    d3_name: "Dr. Khaled Hassan",
    d3_spec: "Orthopedic Surgery",
    d3_desc: "Expert in joint and bone surgery using modern arthroscopy and advanced techniques.",

    contact_title: "Contact Us",
    contact_address_title: "Address",
    contact_address_value: "Olaya Street, Riyadh, Saudi Arabia",

    contact_phone_title: "Phone",
    contact_phone_value: "+966 11 123 4567",

    contact_email_title: "Email",
    contact_email_value: "info@alrifai-clinic.com",

    contact_hours_title: "Working Hours",
    contact_hours_value1: "Sat - Thu: 8:00 AM - 10:00 PM",
    contact_hours_value2: "Fri: 4:00 PM - 10:00 PM",

    map_label: "Clinic Location Map",

    footer_about_title: "About the Clinic",
    footer_about_text: "Arab Clinic provides comprehensive medical services with high quality and professionalism. We are committed to delivering excellent healthcare using modern medical technologies.",

    footer_links_title: "Quick Links",
    footer_link_home: "Home",
    footer_link_services: "Services",
    footer_link_doctors: "Doctors",
    footer_link_booking: "Booking",
    footer_link_contact: "Contact",

    footer_follow_title: "Follow Us",

    copyright: "© 2023 Arab Medical Clinic. All rights reserved.",

    modal_title: "Booking Confirmed!",
    modal_text: "Thank you for booking at Arab Clinic. We will contact you within 24 hours to confirm your appointment.",
    modal_ok: "OK"
  },

  de: {
    page_title: "Arab Klinik – Online Terminbuchung",
    page_desc: "Eine moderne Klinik mit hochwertigen medizinischen Leistungen. Buchen Sie Ihren Termin online schnell und einfach.",

    og_title: "Arab Klinik – Online Terminbuchung",
    og_desc: "Buchen Sie Ihren Termin online schnell und einfach. Professionelles Ärzteteam und exzellenter Service.",

    clinic_name: "Arab Klinik",
    nav_home: "Start",
    nav_services: "Leistungen",
    nav_doctors: "Ärzte",
    nav_booking: "Termin buchen",
    nav_contact: "Kontakt",

    hero_title: "Exzellente Gesundheitsversorgung für ein besseres Leben",
    hero_subtitle: "In der Arab Klinik bieten wir hochwertige medizinische Leistungen mit modernen Technologien. Unser professionelles Team ist für Sie und Ihre Familie da.",
    hero_btn_book: "Jetzt Termin buchen",
    hero_btn_services: "Unsere Leistungen",

    services_title: "Unsere medizinischen Leistungen",
    s1_title: "Kompletter Gesundheitscheck",
    s1_desc: "Umfassende Untersuchungen zur Bewertung der Gesundheit und Früherkennung.",
    s2_title: "Kardiologie",
    s2_desc: "Diagnose und Behandlung von Herz- und Gefäßerkrankungen mit regelmäßiger Kontrolle.",
    s3_title: "Neurologie",
    s3_desc: "Diagnose und Behandlung von Erkrankungen des Nervensystems durch Experten.",
    s4_title: "Orthopädische Chirurgie",
    s4_desc: "Behandlung von Knochen- und Gelenkverletzungen mit modernen Techniken.",
    s5_title: "Augenuntersuchung",
    s5_desc: "Komplette Augenchecks und Behandlung mit modernsten Geräten.",
    s6_title: "Zahnmedizin",
    s6_desc: "Umfassende Zahnleistungen: Reinigung, Füllungen, Kieferorthopädie, Implantate.",

    booking_title: "Online Terminbuchung",
    booking_desc: "Buchen Sie Ihren Termin schnell über das Formular. Wir kontaktieren Sie innerhalb von 24 Stunden zur Bestätigung.",

    lbl_name: "Vollständiger Name",
    ph_name: "Geben Sie Ihren vollständigen Namen ein",

    lbl_phone: "Telefonnummer",
    ph_phone: "Telefonnummer eingeben",

    lbl_email: "E-Mail",
    ph_email: "E-Mail eingeben",

    lbl_date: "Wunschtermin",

    lbl_doctor: "Arzt auswählen",
    doctor_choose: "Arzt auswählen",
    doctor_1: "Dr. Ahmad Mohammad – Kardiologie",
    doctor_2: "Dr. Sarah Ali – Neurologie",
    doctor_3: "Dr. Khaled Hassan – Orthopädie",
    doctor_4: "Dr. Lamyaa Kamal – Augenheilkunde",
    doctor_5: "Dr. Omar Reda – Zahnmedizin",

    lbl_time: "Wunschzeit",
    time_choose: "Zeit auswählen",
    time_1: "09:00 - 10:00",
    time_2: "10:00 - 11:00",
    time_3: "11:00 - 12:00",
    time_4: "13:00 - 14:00",
    time_5: "14:00 - 15:00",
    time_6: "16:00 - 17:00",

    lbl_notes: "Zusätzliche Hinweise (optional)",
    ph_notes: "Zusätzliche Hinweise...",

    btn_submit: "Buchung bestätigen",

    doctors_title: "Unser Ärzteteam",
    d1_name: "Dr. Ahmad Mohammad",
    d1_spec: "Kardiologie",
    d1_desc: "15 Jahre Erfahrung in Diagnose und Behandlung von Herzerkrankungen. Zertifikate von europäischen Universitäten.",

    d2_name: "Dr. Sarah Ali",
    d2_spec: "Neurologie",
    d2_desc: "Spezialisiert auf Erkrankungen des Nervensystems. Veröffentlichte Forschung in renommierten Fachzeitschriften.",

    d3_name: "Dr. Khaled Hassan",
    d3_spec: "Orthopädische Chirurgie",
    d3_desc: "Experte für Knochen- und Gelenkchirurgie mit modernen endoskopischen Verfahren.",

    contact_title: "Kontakt",
    contact_address_title: "Adresse",
    contact_address_value: "Olaya Straße, Riad, Saudi-Arabien",

    contact_phone_title: "Telefon",
    contact_phone_value: "+966 11 123 4567",

    contact_email_title: "E-Mail",
    contact_email_value: "info@alrifai-clinic.com",

    contact_hours_title: "Öffnungszeiten",
    contact_hours_value1: "Sa - Do: 08:00 - 22:00",
    contact_hours_value2: "Fr: 16:00 - 22:00",

    map_label: "Klinik Standort",

    footer_about_title: "Über die Klinik",
    footer_about_text: "Die Arab Klinik bietet umfassende medizinische Leistungen mit hoher Qualität und Professionalität. Wir setzen auf moderne Technologien für beste Versorgung.",

    footer_links_title: "Schnelllinks",
    footer_link_home: "Start",
    footer_link_services: "Leistungen",
    footer_link_doctors: "Ärzte",
    footer_link_booking: "Termin",
    footer_link_contact: "Kontakt",

    footer_follow_title: "Folgen Sie uns",

    copyright: "© 2023 Arab Klinik. Alle Rechte vorbehalten.",

    modal_title: "Termin erfolgreich gebucht!",
    modal_text: "Vielen Dank für Ihre Buchung. Wir kontaktieren Sie innerhalb von 24 Stunden zur Bestätigung.",
    modal_ok: "OK"
  }
};

const langSelect = document.getElementById("langSelect");

function setMeta(lang){
  const t = I18N[lang];

  document.title = t.page_title;

  const desc = document.querySelector('meta[name="description"]');
  if(desc) desc.setAttribute("content", t.page_desc);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if(ogTitle) ogTitle.setAttribute("content", t.og_title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if(ogDesc) ogDesc.setAttribute("content", t.og_desc);
}

function setFont(lang){
  const fontLink = document.getElementById("fontLink");

  if(lang === "ar"){
    fontLink.href = "https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap";
  }else{
    fontLink.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap";
  }
}

function applyLang(lang){
  const t = I18N[lang] || I18N.ar;

  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
  document.body.classList.toggle("ltr", lang !== "ar");

  setMeta(lang);
  setFont(lang);

  // text
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    if(t[key]) el.textContent = t[key];
  });

  // placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    const key = el.getAttribute("data-i18n-placeholder");
    if(t[key]) el.setAttribute("placeholder", t[key]);
  });

  // options
  document.querySelectorAll("option[data-i18n]").forEach(opt=>{
    const key = opt.getAttribute("data-i18n");
    if(t[key]) opt.textContent = t[key];
  });

  localStorage.setItem("siteLang", lang);
}

// =========================
// Booking form + modal
// =========================
const bookingForm = document.getElementById('bookingForm');
const successModal = document.getElementById('successModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const appointmentDetails = document.getElementById('appointmentDetails');

const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const lang = localStorage.getItem("siteLang") || "ar";

  const date = dateInput.value;
  const doctorText = document.getElementById('doctor').selectedOptions[0].textContent;
  const timeText = document.getElementById('time').selectedOptions[0].textContent;

  const dateObj = new Date(date);

  let formattedDate = date;

  // Localized date formatting
  try{
    if(lang === "ar"){
      formattedDate = dateObj.toLocaleDateString('ar-SA', {
        weekday:'long', year:'numeric', month:'long', day:'numeric'
      });
    }else if(lang === "de"){
      formattedDate = dateObj.toLocaleDateString('de-DE', {
        weekday:'long', year:'numeric', month:'long', day:'numeric'
      });
    }else{
      formattedDate = dateObj.toLocaleDateString('en-US', {
        weekday:'long', year:'numeric', month:'long', day:'numeric'
      });
    }
  }catch(e){
    formattedDate = date;
  }

  appointmentDetails.textContent = `${formattedDate} — ${timeText} — ${doctorText}`;

  successModal.classList.add('active');

  bookingForm.reset();
  dateInput.min = today;
});

closeModalBtn.addEventListener('click', () => {
  successModal.classList.remove('active');
});

successModal.addEventListener('click', (e) => {
  if (e.target === successModal) successModal.classList.remove('active');
});

// =========================
// Smooth scroll
// =========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    e.preventDefault();

    window.scrollTo({
      top: targetElement.offsetTop - 75,
      behavior: 'smooth'
    });
  });
});

// =========================
// Phone validation
// =========================
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', (e) => {
  e.target.value = e.target.value.replace(/[^0-9+]/g, '');
  if (e.target.value.includes('+') && e.target.value.indexOf('+') > 0) {
    e.target.value = e.target.value.replace('+', '');
  }
});

// =========================
// Init language
// =========================
const saved = localStorage.getItem("siteLang") || "ar";
langSelect.value = saved;
applyLang(saved);

langSelect.addEventListener("change", ()=>{
  applyLang(langSelect.value);
});
