import { useEffect, useState } from 'react'
import { LanguageContext } from './languageContext'

const translations = {
  ar: {
    About: 'نبذة',
    Skills: 'المهارات',
    Projects: 'المشاريع',
    Designs: 'التصميمات',
    Certificates: 'الشهادات',
    Contact: 'تواصل',
    'Download CV': 'تحميل السيرة الذاتية',
    'Available for opportunities': 'متاح لفرص العمل',
    "Hi, I'm": 'مرحبًا، أنا',
    'I BUILD & DESIGN': 'أبني وأصمّم',
    'SO YOUR': 'خلّي',
    BRAND: 'علامتك التجارية',
    'GETS SEEN.': 'تبان للكل.',
    'About me': 'نبذة عني',
    "I'm Mohamed Abdellah, a frontend developer and graphic designer. I build fast, clean websites and design eye-catching content that makes your brand stand out.":
      'أنا محمد عبد اللاه، مطور واجهات أمامية ومصمم جرافيك. أبني مواقع سريعة ومنظمة، وأصمم محتوى جذابًا يجعل علامتك تبرز.',
    'View My Work': 'شاهد أعمالي',
    'Contact Me': 'تواصل معي',
    Scroll: 'تصفّح',
    'Frontend Developer': 'مطور واجهات أمامية',
    Frontend: 'الواجهة الأمامية',
    'Creative Designer': 'مصمم إبداعي',
    'Social Media Design': 'تصميم سوشيال ميديا',
    'About Me': 'نبذة عني',
    'Who I am': 'من أنا',
    'Years Learning': 'سنوات من التعلم',
    'Projects Shipped': 'مشاريع مكتملة',
    'Designs Created': 'تصميمات منفذة',
    'Student at the Faculty of Science, Al-Azhar University, with a strong passion for frontend development and visual design. I enjoy turning ideas into real, working projects and I\'m always looking for opportunities to learn and grow.':
      'طالب بكلية العلوم في جامعة الأزهر، شغوف بتطوير الواجهات الأمامية والتصميم البصري. أستمتع بتحويل الأفكار إلى مشاريع حقيقية، وأسعى دائمًا للتعلم والتطور.',
    'Frontend Developer & Graphic Designer. I design eye-catching visuals and turn them into clean, interactive websites with React and Tailwind CSS.':
      'مطور واجهات أمامية ومصمم جرافيك. أصمم محتوى جذابًا وأحوله إلى مواقع تفاعلية نظيفة باستخدام React وTailwind CSS.',
    "I've built a solid foundation in HTML, CSS, and JavaScript, and I'm now focused on React and Tailwind CSS to create clean, modern, and interactive web experiences — from small UI components to complete applications. Alongside coding, I design social media content and brand visuals.":
      'أسست قاعدة قوية في HTML وCSS وJavaScript، وأركز حاليًا على React وTailwind CSS لإنشاء تجارب ويب عصرية وتفاعلية، من مكونات الواجهة إلى التطبيقات الكاملة. وإلى جانب البرمجة، أصمم محتوى السوشيال ميديا والهويات البصرية.',
    'My Skills': 'مهاراتي',
    'Technologies and tools I use to bring ideas to life': 'التقنيات والأدوات التي أستخدمها لتحويل الأفكار إلى واقع',
    'Tools & Workflow': 'الأدوات وسير العمل',
    'My Projects': 'مشاريعي',
    "A selection of things I've built while learning frontend development": 'مجموعة من المشاريع التي أنشأتها خلال تعلم تطوير الواجهات الأمامية',
    'A movie and TV discovery app built with React and the TMDB API, featuring live search, trending titles, and a favorites system with localStorage persistence.':
      'تطبيق لاكتشاف الأفلام والمسلسلات باستخدام React وTMDB API، يتضمن بحثًا مباشرًا وعناوين رائجة وقائمة مفضلة محفوظة.',
    'An Arabic (RTL) e-commerce storefront with product search, category filtering, and a shopping cart with live item count.':
      'متجر إلكتروني عربي يدعم البحث عن المنتجات والتصفية حسب الفئة وسلة مشتريات تفاعلية.',
    'A clean admin dashboard UI displaying user, post, and product stats alongside a detailed product table.':
      'لوحة تحكم إدارية تعرض إحصائيات المستخدمين والمنشورات والمنتجات مع جدول تفصيلي.',
    'A product management system supporting full create, read, update, and delete operations with search by title or category.':
      'نظام لإدارة المنتجات يدعم الإضافة والعرض والتعديل والحذف، مع البحث بالاسم أو الفئة.',
    'A stylish landing page for a coffee shop, focused on clean layout and an inviting hero section.':
      'صفحة هبوط أنيقة لمقهى بتصميم مرتب وواجهة ترحيبية جذابة.',
    'An Arabic (RTL) landing page for a professional software company, featuring a modern dark design with sections for services, portfolio, team, and contact.':
      'صفحة هبوط عربية لشركة برمجيات بتصميم داكن وعصري وأقسام للخدمات والأعمال والفريق والتواصل.',
    'Live Demo': 'معاينة مباشرة',
    'My Designs': 'تصميماتي',
    'A selection of my graphic design and social media work': 'مجموعة من أعمالي في التصميم الجرافيكي والسوشيال ميديا',
    View: 'عرض',
    Close: 'إغلاق',
    'Show More': 'عرض المزيد',
    'Show Less': 'عرض أقل',
    'My Certificates': 'شهاداتي',
    "Courses I've completed to strengthen my frontend fundamentals": 'الدورات التي أكملتها لتعزيز أساسياتي في تطوير الواجهات',
    'JavaScript Course': 'دورة JavaScript',
    'HTML and CSS Course': 'دورة HTML وCSS',
    'Nouvil Platform': 'منصة نوفيل',
    'July 2026': 'يوليو 2026',
    'Pizza 20% Off Post': 'منشور بيتزا بخصم 20%',
    'Red Bull Energy Drink Ad': 'إعلان مشروب ريد بول',
    'Burger Instagram Post': 'منشور برجر لإنستجرام',
    'KitKat Ad': 'إعلان كيت كات',
    'Maraya Yogurt Ad': 'إعلان زبادي مراعي',
    'Restaurant Burger Ad': 'إعلان برجر لمطعم',
    'Pizza Instagram Post': 'منشور بيتزا لإنستجرام',
    'Hot Burger Post': 'منشور برجر حار',
    'Creative Design': 'تصميم إبداعي',
    'Get In': 'تواصل',
    'Touch': 'معي',
    "Have an opportunity or a question? Feel free to reach out — I'd love to hear from you.":
      'لديك فرصة أو سؤال؟ يسعدني تواصلك معي.',
    Email: 'البريد الإلكتروني',
    'All rights reserved.': 'جميع الحقوق محفوظة.',
    'Back to top': 'العودة للأعلى',
    'Creative Digital Specialist': 'متخصص رقمي إبداعي',
    'Graphic Design': 'التصميم الجرافيكي',
    'Front-End Development': 'تطوير واجهات أمامية',
    'Frontend Development': 'تطوير واجهات أمامية',
    'Brand Identity': 'الهوية البصرية',
    'Video Editing': 'تحرير الفيديو',
    'Based in Egypt': 'مقيم في مصر',
    'working worldwide': 'وأعمل مع عملاء حول العالم',
    Services: 'الخدمات',
  },
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = window.localStorage.getItem('portfolio-language')
    return savedLanguage === 'ar' ? 'ar' : 'en'
  })

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    window.localStorage.setItem('portfolio-language', language)
  }, [language])

  const t = (text) => translations[language]?.[text] ?? text

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}