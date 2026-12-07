import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
} from 'react';
import PropTypes from 'prop-types';
import {
  getLocalizedLocation,
  getRouteLanguage,
  getSiteRoute,
  localizeInternalHref,
} from '../routing/siteRoutes.js';
import { syncDocumentMetadata } from '../seo/documentMetadata.js';

const STORAGE_KEY = 'sss-language';
const TRANSLATABLE_ATTRIBUTES = ['aria-label', 'placeholder', 'title', 'alt'];
export const arabicTranslations = {
  // Shared navigation and footer
  'Salahuddin Softtech Solutions home': 'الصفحة الرئيسية لصلاح الدين سوفتك سوليوشنس',
  'Salahuddin Softtech Solutions': 'صلاح الدين سوفتك سوليوشنس',
  'AEC Software & Licensing': 'برمجيات وتراخيص العمارة والهندسة والإنشاء',
  Home: 'الرئيسية',
  Products: 'المنتجات',
  'Software & Licensing': 'البرمجيات والتراخيص',
  'IT & Hardware': 'تقنية المعلومات والأجهزة',
  'Cybersecurity & Surveillance': 'الأمن السيبراني والمراقبة',
  Services: 'الخدمات',
  Partners: 'الشركاء',
  '3D Laser Scanning': 'المسح الليزري ثلاثي الأبعاد',
  'Digital Solutions & AI': 'الحلول الرقمية والذكاء الاصطناعي',
  Technologies: 'التقنيات',
  About: 'من نحن',
  'Contact Us': 'تواصل معنا',
  'Switch language': 'تبديل اللغة',
  'Switch to Arabic': 'التبديل إلى العربية',
  'Switch to English': 'التبديل إلى الإنجليزية',
  'Open navigation': 'فتح قائمة التنقل',
  'Close navigation': 'إغلاق قائمة التنقل',
  'Switch to light mode': 'التبديل إلى الوضع الفاتح',
  'Switch to dark mode': 'التبديل إلى الوضع الداكن',
  'Software & Licensing': 'البرمجيات والتراخيص',
  'IT & Hardware Supply': 'توريد تقنية المعلومات والأجهزة',
  '3D Scanning & GPR': 'المسح ثلاثي الأبعاد والرادار المخترق للأرض',
  Solutions: 'الحلول',
  Company: 'الشركة',
  'About Us': 'من نحن',
  'Our Partners': 'شركاؤنا',
  'Contact Info': 'معلومات الاتصال',
  'Flat 208, Salahuddin Centre': 'شقة 208، مركز صلاح الدين',
  'Flat 208, Salahuddin Centre,': 'شقة 208، مركز صلاح الدين،',
  'Flat 208,': 'شقة 208،',
  'Suite 35, Salahuddin Centre': 'جناح 35، مركز صلاح الدين',
  'Suite 35, Salahuddin Centre,': 'جناح 35، مركز صلاح الدين،',
  'Suite 35,': 'جناح 35،',
  'Salahuddin Center 100,': 'مركز صلاح الدين 100،',
  'Road 402, Block 304,': 'طريق 402، مجمع 304،',
  'Salahuddin Centre,': 'مركز صلاح الدين،',
  'Manama, Kingdom of Bahrain': 'المنامة، مملكة البحرين',
  'Flat 208, Salahuddin Centre, P.O. Box 846, Manama, Kingdom of Bahrain':
    'شقة 208، مركز صلاح الدين، ص.ب. 846، المنامة، مملكة البحرين',
  'P.O. Box 846, Manama,': 'ص.ب. 846، المنامة،',
  'P.O. Box 846 Manama,': 'ص.ب. 846 المنامة،',
  'Kingdom of Bahrain': 'مملكة البحرين',
  'Sunday–Thursday, 9:00–5:00': 'الأحد–الخميس، 9:00–5:00',
  'Sunday-Thursday': 'الأحد–الخميس',
  'Your technology partner in Bahrain for software, hardware, field services and digital systems built around your organisation.':
    'شريككم التقني في البحرين للبرمجيات والأجهزة والخدمات الميدانية والأنظمة الرقمية المصممة بما يلائم مؤسستكم.',
  'Company links': 'روابط الشركة',
  'Salahuddin Softtech Solutions on LinkedIn': 'صلاح الدين سوفتك سوليوشنس على لينكدإن',
  'Salahuddin Softtech Solutions on Instagram': 'صلاح الدين سوفتك سوليوشنس على إنستغرام',
  'Email Salahuddin Softtech Solutions': 'مراسلة صلاح الدين سوفتك سوليوشنس',
  'Salahuddin Softtech Solutions on Google Maps': 'صلاح الدين سوفتك سوليوشنس على خرائط جوجل',
  '© 2026 Salahuddin Softtech Solutions. All rights reserved.':
    '© 2026 صلاح الدين سوفتك سوليوشنس. جميع الحقوق محفوظة.',
  Legal: 'قانوني',
  'Privacy Policy': 'سياسة الخصوصية',
  'Terms of Use': 'شروط الاستخدام',

  // Repeated actions and service language
  'Get a Quote': 'اطلب عرض سعر',
  'Get in Touch': 'تواصل معنا',
  'View All Technologies →': 'عرض جميع التقنيات ←',
  'Download Capability PDF': 'تحميل ملف القدرات',
  'Download Our Brochure': 'تحميل الكتيب',
  'Download Company Profile': 'تحميل الملف التعريفي للشركة',
  'Download our Profile': 'تحميل ملفنا التعريفي',
  'Page unavailable': 'الصفحة غير متاحة',
  'Page not found.': 'الصفحة غير موجودة.',
  'The address may be incorrect, or the page may have moved. Return to the homepage to continue browsing Salahuddin Softtech Solutions.':
    'قد يكون العنوان غير صحيح، أو ربما نُقلت الصفحة. عُد إلى الصفحة الرئيسية لمتابعة تصفح موقع صلاح الدين سوفتك سوليوشنس.',
  'Return to Home': 'العودة إلى الرئيسية',
  '/ Products /': '/ المنتجات /',
  '/ Services /': '/ الخدمات /',
  'Industries We Serve': 'القطاعات التي نخدمها',
  'Our Process': 'منهجية عملنا',
  'Authorised supplier for:': 'مورد معتمد لـ:',

  // Home
  'Your Technology & Innovation Partner': 'شريككم في التقنية والابتكار',
  'Engineering the Digital Future of Bahrain & the Gulf':
    'نصنع المستقبل الرقمي للبحرين والخليج',
  'From Autodesk and Bentley software to 3D laser scanning, AI solutions, and enterprise IT — Salahuddin Softtech Solutions (SSS) delivers integrated technology that moves your projects forward.':
    'من برمجيات أوتوديسك وبنتلي إلى المسح الليزري ثلاثي الأبعاد وحلول الذكاء الاصطناعي وتقنية المعلومات للمؤسسات، تقدم SSS تقنيات متكاملة تدفع مشاريعكم إلى الأمام.',
  'Explore Our Services': 'استكشف خدماتنا',
  'Inquire with us →': 'استفسر منا ←',
  'What We Do': 'ما نقدمه',
  'Integrated Solutions. Endless Possibilities.': 'حلول متكاملة. إمكانات بلا حدود.',
  'Core Business': 'نشاط أساسي',
  'AEC Software': 'برمجيات العمارة والهندسة والإنشاء',
  '& Licensing': 'والتراخيص',
  "Authorised reseller and implementation partner for the world's leading design technology platforms. From AutoCAD and Revit to Bentley MicroStation and Adobe Creative Suite — we supply, train, and support.":
    'موزع معتمد وشريك تنفيذ لأبرز منصات تقنيات التصميم العالمية. من أوتوكاد وريفيت إلى بنتلي مايكروستيشن وأدوبي كريتيف كلاود، نوفر البرمجيات والتدريب والدعم.',
  'New Service': 'خدمة جديدة',
  '3D Laser': 'المسح الليزري',
  Scanning: 'ثلاثي الأبعاد',
  'Millimetre-accurate point cloud capture for as-built documentation, scan-to-BIM, and facility management across construction, oil & gas, and heritage sites.':
    'التقاط سحب نقطية بدقة مليمترية لتوثيق الوضع القائم، والتحويل من المسح إلى نمذجة معلومات البناء، وإدارة المرافق في مواقع الإنشاء والنفط والغاز والتراث.',
  'Ground Penetrating': 'الرادار المخترق',
  Radar: 'للأرض',
  'Non-destructive subsurface scanning for utility mapping, rebar detection, and void identification before excavation or construction begins.':
    'مسح غير إتلافي لما تحت السطح لرسم خرائط المرافق وكشف حديد التسليح والفراغات قبل بدء الحفر أو الإنشاء.',
  Growing: 'خدمة متنامية',
  Supply: 'توريد الأجهزة',
  'Enterprise hardware, workstations, and AMC services. Authorised supplier for Lenovo, HP, Dell, ASUS, Acer, and Fortinet.':
    'أجهزة مؤسسية ومحطات عمل وعقود صيانة سنوية. مورد معتمد للعديد من أبرز العلامات التقنية العالمية.',
  Cybersecurity: 'الأمن السيبراني',
  '& Surveillance': 'والمراقبة',
  'End-to-end security solutions: network protection, CCTV, ESET endpoint security, and Fortinet infrastructure for enterprise and government.':
    'حلول أمنية متكاملة تشمل حماية الشبكات وكاميرات المراقبة وأمن نقاط النهاية والبنية التحتية للمؤسسات والجهات الحكومية.',
  'AI · Coming Soon': 'الذكاء الاصطناعي · قريباً',
  'Web, App Dev': 'تطوير الويب والتطبيقات',
  '& AI Solutions': 'وحلول الذكاء الاصطناعي',
  'Custom web and mobile applications, ERP/CRM integration, and AI-powered tools for data management, automation, and business intelligence.':
    'تطبيقات ويب وهواتف مخصصة، وتكامل أنظمة تخطيط الموارد وإدارة علاقات العملاء، وأدوات مدعومة بالذكاء الاصطناعي لإدارة البيانات والأتمتة وذكاء الأعمال.',
  'Why Choose SSS': 'لماذا تختار SSS',
  'One partner.': 'شريك واحد.',
  'Every layer of your technology.': 'لكل طبقة من تقنياتكم.',
  'From engineering software and enterprise infrastructure to cybersecurity, reality capture, and custom digital platforms, SSS brings the expertise together under one trusted local partner. That means fewer handovers, clearer accountability, and better connected technology decisions from planning through long-term support. It keeps priorities aligned as requirements evolve, with one accountable team throughout delivery.':
    'من البرمجيات الهندسية والبنية التحتية للمؤسسات إلى الأمن السيبراني والتقاط الواقع والمنصات الرقمية المخصصة، تجمع SSS الخبرات تحت مظلة شريك محلي موثوق. وهذا يعني تسليمات أقل بين الأطراف، ومسؤولية أوضح، وقرارات تقنية أكثر ترابطاً من التخطيط وحتى الدعم طويل الأمد، مع فريق واحد مسؤول يحافظ على اتساق الأولويات مع تطور المتطلبات.',
  'Local expertise, regional experience': 'خبرة محلية وتجربة إقليمية',
  'Based in Bahrain. Built for Gulf organisations.': 'من البحرين. مصمم لمؤسسات الخليج.',
  'We understand Gulf industries and operating environments, combining responsive local support with global standards.':
    'نفهم قطاعات الخليج وبيئات التشغيل فيه، ونجمع بين الدعم المحلي السريع والمعايير العالمية.',
  'End-to-end capability': 'قدرات متكاملة من البداية إلى النهاية',
  'From infrastructure to intelligence.': 'من البنية التحتية إلى الذكاء.',
  'We connect hardware, software, data, security, reality capture, and AI into one complete technology solution.':
    'نربط الأجهزة والبرمجيات والبيانات والأمن والتقاط الواقع والذكاء الاصطناعي ضمن حل تقني متكامل.',
  'Proven technology ecosystem': 'منظومة تقنية موثوقة',
  'Global technologies, delivered locally.': 'تقنيات عالمية، بتنفيذ محلي.',
  'Leading vendor partnerships give clients trusted platforms, specialist expertise, implementation support, and guidance.':
    'تمنح شراكاتنا مع الموردين الرائدين عملاءنا منصات موثوقة وخبرات متخصصة ودعم تنفيذ وإرشاداً مستمراً.',
  'Long-term support': 'دعم طويل الأمد',
  'We stay beyond delivery.': 'نبقى معكم بعد التسليم.',
  'We provide implementation, training, maintenance, optimisation, and responsive local support as your needs evolve.':
    'نقدم التنفيذ والتدريب والصيانة والتحسين والدعم المحلي السريع مع تطور احتياجاتكم.',
  'Years serving': 'عاماً من الخدمة في',
  'Bahrain & the GCC': 'البحرين ودول الخليج',
  'Bahrain & GCC': 'البحرين ودول الخليج',
  'Clients across': 'عميل في قطاعات',
  'AEC, Gov & Industry': 'الهندسة والحكومة والصناعة',
  'Global technology': 'شراكة تقنية',
  partnerships: 'عالمية',
  'Laser scan accuracy': 'دقة المسح الليزري',
  'in the field': 'في المواقع',
  'Trusted By': 'يثق بنا',
  'Companies that rely on SSS across Bahrain and the Gulf':
    'شركات تعتمد على SSS في البحرين والخليج',
  'Technology Partners': 'شركاء التقنية',
  'Industry-leading technologies.': 'تقنيات رائدة في القطاع.',
  'Delivered by SSS.': 'تقدمها SSS.',
  'We work with established technology leaders across engineering, infrastructure, cybersecurity, and digital platforms—giving clients access to proven systems, local implementation, and long-term support.':
    'نعمل مع رواد تقنيين راسخين في الهندسة والبنية التحتية والأمن السيبراني والمنصات الرقمية، لنمنح عملاءنا أنظمة مجرّبة وتنفيذاً محلياً ودعماً طويل الأمد.',
  'Engineering & Design': 'الهندسة والتصميم',
  'Design, BIM, project controls, and creative software.':
    'برمجيات التصميم ونمذجة معلومات البناء وضبط المشاريع والإبداع.',
  'Engineering & Design technology partners': 'شركاء تقنيات الهندسة والتصميم',
  'Infrastructure & Workplace': 'البنية التحتية وبيئة العمل',
  'Enterprise hardware and workplace technology.': 'أجهزة المؤسسات وتقنيات بيئة العمل.',
  'Infrastructure & Workplace technology partners': 'شركاء تقنيات البنية التحتية وبيئة العمل',
  'Security platforms for networks, endpoints, and access.':
    'منصات أمنية للشبكات ونقاط النهاية والتحكم بالدخول.',
  'Cybersecurity technology partners': 'شركاء تقنيات الأمن السيبراني',
  'Digital & AI': 'الحلول الرقمية والذكاء الاصطناعي',
  'Cloud, data, application, and AI technologies.':
    'تقنيات السحابة والبيانات والتطبيقات والذكاء الاصطناعي.',
  'Digital & AI technology partners': 'شركاء التقنيات الرقمية والذكاء الاصطناعي',
  'Ready to work with SSS?': 'مستعدون للعمل مع SSS؟',
  'Ready to work': 'مستعدون للعمل',
  'with SSS?': 'مع SSS؟',

  // Privacy policy
  'Your information': 'معلوماتكم',
  'Clear information about how we handle your data.':
    'معلومات واضحة حول كيفية تعاملنا مع بياناتكم.',
  'This policy explains what personal information Salahuddin Softtech Solutions collects through this website, why we use it, who may receive it, and the choices available to you.':
    'توضح هذه السياسة المعلومات الشخصية التي تجمعها صلاح الدين سوفتك سوليوشنس عبر هذا الموقع، وأسباب استخدامها، والجهات التي قد تتلقاها، والخيارات المتاحة لكم.',
  'Policy information': 'معلومات السياسة',
  'Effective date': 'تاريخ السريان',
  '25 July 2026': '25 يوليو 2026',
  'Last updated': 'آخر تحديث',
  'On this page': 'في هذه الصفحة',
  '1. Who we are': '1. من نحن',
  '2. Information we collect': '2. المعلومات التي نجمعها',
  '3. How we use information': '3. كيفية استخدام المعلومات',
  '4. Lawful reasons for processing': '4. الأسس القانونية للمعالجة',
  '5. Required and optional information': '5. المعلومات المطلوبة والاختيارية',
  '6. Who we share information with': '6. الجهات التي نشارك المعلومات معها',
  '7. Email delivery through Resend': '7. إرسال البريد الإلكتروني عبر Resend',
  '8. International transfers': '8. عمليات النقل الدولية',
  '9. How long we keep information': '9. مدة الاحتفاظ بالمعلومات',
  '10. How we protect information': '10. كيفية حماية المعلومات',
  '11. Your rights': '11. حقوقكم',
  '12. Cookies and third-party services': '12. ملفات تعريف الارتباط وخدمات الأطراف الثالثة',
  '13. Children’s information': '13. معلومات الأطفال',
  '14. External links': '14. الروابط الخارجية',
  '15. Changes to this policy': '15. التغييرات على هذه السياسة',
  '16. Contact us': '16. تواصلوا معنا',
  'In brief': 'باختصار',
  'We use the information you provide to respond to your enquiry and manage any resulting business relationship. We do not sell personal information and do not use contact-form submissions for unrelated marketing.':
    'نستخدم المعلومات التي تقدمونها للرد على استفساركم وإدارة أي علاقة عمل تنتج عنه. لا نبيع المعلومات الشخصية ولا نستخدم بيانات نموذج الاتصال لأغراض تسويقية غير مرتبطة.',
  'Salahuddin Softtech Solutions (“SSS”, “we”, “us” or “our”) is a technology company based in the Kingdom of Bahrain. For personal information collected through this website, SSS determines why and how that information is processed and acts as the data controller.':
    'صلاح الدين سوفتك سوليوشنس («SSS» أو «نحن» أو «لنا») شركة تقنية مقرها مملكة البحرين. وبالنسبة للمعلومات الشخصية التي تُجمع عبر هذا الموقع، تحدد SSS أسباب وكيفية معالجتها وتعمل بصفتها المتحكم في البيانات.',
  'Information you provide': 'المعلومات التي تقدمونها',
  'When you use our contact form, we may collect:':
    'عند استخدام نموذج الاتصال، قد نجمع:',
  'your full name;': 'اسمكم الكامل؛',
  'your email address;': 'عنوان بريدكم الإلكتروني؛',
  'your phone number;': 'رقم هاتفكم؛',
  'your company name;': 'اسم شركتكم؛',
  'the service or type of enquiry you select; and':
    'الخدمة أو نوع الاستفسار الذي تختارونه؛ و',
  'the contents of your message and any information you choose to include.':
    'محتوى رسالتكم وأي معلومات تختارون تضمينها.',
  'Information collected when you visit': 'المعلومات التي تُجمع عند الزيارة',
  'Our website and hosting infrastructure may automatically process limited technical information needed to deliver and secure the website. This may include your IP address, browser and device type, operating system, referring page, requested pages, and the date and time of a request.':
    'قد يعالج موقعنا وبنية الاستضافة تلقائياً معلومات تقنية محدودة لازمة لتقديم الموقع وتأمينه. وقد تشمل عنوان بروتوكول الإنترنت ونوع المتصفح والجهاز ونظام التشغيل والصفحة المُحيلة والصفحات المطلوبة وتاريخ الطلب ووقته.',
  'We do not currently use advertising trackers or website analytics tools. If that changes, we will update this policy and introduce any notice or consent controls required by applicable law.':
    'لا نستخدم حالياً أدوات تتبع إعلانية أو أدوات تحليل للموقع. وإذا تغير ذلك، فسنحدث هذه السياسة ونطبق أي إشعارات أو ضوابط موافقة يقتضيها القانون.',
  'We use personal information only where it is relevant to:':
    'نستخدم المعلومات الشخصية فقط عندما تكون ذات صلة بما يلي:',
  'receive, review and respond to enquiries;': 'استلام الاستفسارات ومراجعتها والرد عليها؛',
  'prepare quotations or discuss requested products and services;':
    'إعداد عروض الأسعار أو مناقشة المنتجات والخدمات المطلوبة؛',
  'route an enquiry to the appropriate SSS team member;':
    'توجيه الاستفسار إلى عضو الفريق المختص في SSS؛',
  'respond to support, callback and security-assessment requests;':
    'الرد على طلبات الدعم ومعاودة الاتصال والتقييم الأمني؛',
  'review careers-related messages;': 'مراجعة الرسائل المتعلقة بالوظائف؛',
  'maintain appropriate records of business correspondence;':
    'الاحتفاظ بسجلات مناسبة للمراسلات التجارية؛',
  'protect the website, our email systems and users against spam or misuse;':
    'حماية الموقع وأنظمة البريد والمستخدمين من الرسائل المزعجة أو إساءة الاستخدام؛',
  'establish, exercise or defend legal rights; and':
    'إثبات الحقوق القانونية أو ممارستها أو الدفاع عنها؛ و',
  'meet legal, regulatory and accounting obligations.':
    'الوفاء بالالتزامات القانونية والتنظيمية والمحاسبية.',
  'We do not make decisions about you solely through automated processing, and we do not sell or rent contact-form information.':
    'لا نتخذ قرارات بشأنكم بالاعتماد حصراً على المعالجة الآلية، ولا نبيع أو نؤجر معلومات نموذج الاتصال.',
  'Depending on the nature of your enquiry, we process personal information because:':
    'بحسب طبيعة استفساركم، نعالج المعلومات الشخصية للأسباب التالية:',
  'you have asked us to take steps before entering into a contract;':
    'طلبتم منا اتخاذ خطوات قبل إبرام عقد؛',
  'it is in our legitimate interests to respond to genuine enquiries, operate our website securely and manage our business, provided those interests do not conflict with your rights;':
    'تقتضي مصالحنا المشروعة الرد على الاستفسارات الحقيقية وتشغيل الموقع بأمان وإدارة أعمالنا، بشرط ألا تتعارض هذه المصالح مع حقوقكم؛',
  'processing is necessary to comply with a legal obligation; or':
    'تكون المعالجة ضرورية للامتثال لالتزام قانوني؛ أو',
  'you have given clear consent where consent is required.':
    'قدمتم موافقة واضحة عندما تكون الموافقة مطلوبة.',
  'Where we rely on consent, you may withdraw it by contacting us. Withdrawal does not affect processing that was lawful before consent was withdrawn.':
    'عندما نعتمد على الموافقة، يمكنكم سحبها بالتواصل معنا. ولا يؤثر السحب على المعالجة التي كانت قانونية قبل سحب الموافقة.',
  'Your full name, email address, enquiry category and message are required so that we can understand and respond to your request. Your phone number and company name are optional.':
    'يلزم الاسم الكامل والبريد الإلكتروني وفئة الاستفسار والرسالة لكي نفهم طلبكم ونرد عليه. أما رقم الهاتف واسم الشركة فاختياريان.',
  'If you do not provide the required fields, the website cannot send your enquiry. Please do not include passwords, payment-card information, health information, government identification numbers or other sensitive personal information in the message field.':
    'إذا لم تقدموا الحقول المطلوبة، فلن يتمكن الموقع من إرسال استفساركم. يرجى عدم تضمين كلمات مرور أو بيانات بطاقات دفع أو معلومات صحية أو أرقام هوية حكومية أو معلومات شخصية حساسة أخرى في حقل الرسالة.',
  'We may disclose personal information only where reasonably necessary to:':
    'قد نفصح عن المعلومات الشخصية فقط عند الضرورة المعقولة إلى:',
  'SSS employees and authorised contractors who need it to handle your enquiry;':
    'موظفي SSS والمتعاقدين المعتمدين الذين يحتاجونها لمعالجة استفساركم؛',
  'service providers that host, secure, maintain or support our website and email systems;':
    'مزودي الخدمات الذين يستضيفون أو يؤمنون أو يصونون أو يدعمون موقعنا وأنظمة البريد؛',
  'Resend, which processes and delivers contact-form email on our behalf;':
    'Resend، التي تعالج رسائل نموذج الاتصال وترسلها نيابة عنا؛',
  'Google, when you load or interact with the embedded Google Map on our contact page;':
    'Google، عند تحميل خريطة Google المضمنة في صفحة الاتصال أو التفاعل معها؛',
  'professional advisers, insurers, auditors or authorities where necessary to protect our rights or comply with law; and':
    'المستشارين المهنيين وشركات التأمين والمدققين أو السلطات عند الحاجة لحماية حقوقنا أو الامتثال للقانون؛ و',
  'another organisation involved in a genuine restructuring, merger or transfer of our business, subject to appropriate confidentiality and legal safeguards.':
    'مؤسسة أخرى مشاركة في إعادة هيكلة أو اندماج أو نقل حقيقي لأعمالنا، مع مراعاة ضمانات السرية والحماية القانونية المناسبة.',
  'We require service providers acting on our behalf to process information only for the agreed service and to protect it appropriately.':
    'نلزم مزودي الخدمات العاملين نيابة عنا بمعالجة المعلومات للخدمة المتفق عليها فقط وحمايتها على نحو مناسب.',
  'We use Resend, operated by Plus Five Five, Inc., to deliver messages submitted through the website to our business inbox. Resend processes information on our behalf as an email service provider. This processing may include your email address, name, message content, enquiry category, email subject, sender and recipient details, and delivery-event information.':
    'نستخدم Resend، التي تديرها Plus Five Five, Inc.، لإرسال الرسائل المقدمة عبر الموقع إلى صندوق بريد أعمالنا. وتعالج Resend المعلومات نيابة عنا بصفتها مزود خدمة بريد إلكتروني. وقد تشمل المعالجة بريدكم واسمكم ومحتوى الرسالة وفئة الاستفسار وعنوان البريد وبيانات المرسل والمستلم ومعلومات حدث التسليم.',
  'Resend states that its primary processing operations take place in the United States and that it uses authorised subprocessors to provide its service. Resend ordinarily retains email data for 30 days on its standard plans. We do not use Resend’s marketing, email-open tracking or link-tracking features for website contact enquiries.':
    'تذكر Resend أن عمليات المعالجة الأساسية تتم في الولايات المتحدة وأنها تستخدم معالجين فرعيين معتمدين لتقديم خدمتها. وتحتفظ عادة ببيانات البريد لمدة 30 يوماً في خططها القياسية. ولا نستخدم ميزات التسويق أو تتبع فتح الرسائل أو الروابط لاستفسارات الموقع.',
  'You can read Resend’s': 'يمكنكم الاطلاع على',
  and: 'و',
  'Data Processing Addendum': 'ملحق معالجة البيانات',
  'Subprocessor List': 'قائمة المعالجين الفرعيين',
  'Some providers that support this website operate outside the Kingdom of Bahrain. In particular, contact-form information processed through Resend is transferred to and primarily processed in the United States. Google and our eventual hosting provider may also process technical information in other countries.':
    'يعمل بعض مزودي الخدمات الداعمين لهذا الموقع خارج مملكة البحرين. وعلى وجه الخصوص، تُنقل معلومات نموذج الاتصال التي تعالجها Resend إلى الولايات المتحدة وتُعالج فيها أساساً. وقد تعالج Google ومزود الاستضافة معلومات تقنية في دول أخرى.',
  'Where personal information is transferred outside Bahrain, we take steps required by applicable law to ensure an appropriate level of protection. Depending on the circumstances, these measures may include contractual safeguards, commitments from the service provider, restricted access, and consent or regulatory approval where required.':
    'عند نقل معلومات شخصية خارج البحرين، نتخذ الخطوات التي يقتضيها القانون لضمان مستوى مناسب من الحماية، وقد تشمل ضمانات تعاقدية والتزامات من مزود الخدمة وتقييد الوصول والموافقة أو الاعتماد التنظيمي عند الحاجة.',
  'We retain information only for as long as it is reasonably needed:':
    'نحتفظ بالمعلومات للمدة المعقولة اللازمة فقط:',
  'general contact enquiries are normally retained for up to 24 months after our last meaningful communication;':
    'تُحفظ استفسارات الاتصال العامة عادة لمدة تصل إلى 24 شهراً بعد آخر تواصل جوهري؛',
  'careers-related enquiries are normally retained for up to 12 months unless a longer period is agreed or legally required;':
    'تُحفظ الاستفسارات المتعلقة بالوظائف عادة لمدة تصل إلى 12 شهراً ما لم تُتفق مدة أطول أو يقتضها القانون؛',
  'if an enquiry results in a customer, supplier or contractual relationship, related records may be kept for the duration of that relationship and for any additional period required for accounting, legal claims or regulatory obligations;':
    'إذا أدى الاستفسار إلى علاقة عميل أو مورد أو علاقة تعاقدية، فقد تُحفظ السجلات طوال مدة العلاقة وأي مدة إضافية تتطلبها المحاسبة أو المطالبات القانونية أو الالتزامات التنظيمية؛',
  'technical and security logs are kept only for the period reasonably needed for security, troubleshooting and service operation; and':
    'تُحفظ السجلات التقنية والأمنية للمدة المعقولة اللازمة للأمن واستكشاف الأعطال وتشغيل الخدمة؛ و',
  'Resend ordinarily retains email data for 30 days on its standard plans, subject to its own legal and security obligations.':
    'تحتفظ Resend عادة ببيانات البريد لمدة 30 يوماً في خططها القياسية، وفق التزاماتها القانونية والأمنية.',
  'When information is no longer required, we take reasonable steps to delete, anonymise or securely dispose of it.':
    'عندما لا تعود المعلومات مطلوبة، نتخذ خطوات معقولة لحذفها أو إخفاء هويتها أو التخلص منها بأمان.',
  'We use reasonable technical and organisational measures designed to protect personal information against unauthorised access, loss, misuse, alteration or disclosure. These measures include limiting access to personnel who need the information, protecting accounts and credentials, using encrypted connections, applying server-side form controls, and selecting service providers with relevant security commitments.':
    'نستخدم تدابير تقنية وتنظيمية معقولة لحماية المعلومات الشخصية من الوصول غير المصرح أو الفقد أو سوء الاستخدام أو التغيير أو الإفصاح. وتشمل تقييد الوصول وحماية الحسابات وبيانات الاعتماد واستخدام اتصالات مشفرة وتطبيق ضوابط للنموذج على الخادم واختيار مزودين ذوي التزامات أمنية مناسبة.',
  'No website, internet transmission or electronic storage system can be guaranteed to be completely secure. Please avoid submitting confidential or sensitive information that is not necessary for your enquiry.':
    'لا يمكن ضمان الأمان الكامل لأي موقع أو نقل عبر الإنترنت أو نظام تخزين إلكتروني. يرجى تجنب إرسال معلومات سرية أو حساسة غير ضرورية لاستفساركم.',
  'Subject to the Bahrain Personal Data Protection Law and any applicable limitations, you may have the right to:':
    'مع مراعاة قانون حماية البيانات الشخصية البحريني وأي قيود سارية، قد يكون لكم الحق في:',
  'ask whether we process personal information about you;':
    'السؤال عما إذا كنا نعالج معلومات شخصية تخصكم؛',
  'request access to information we hold about you;':
    'طلب الوصول إلى المعلومات التي نحتفظ بها عنكم؛',
  'request correction of inaccurate or incomplete information;':
    'طلب تصحيح المعلومات غير الدقيقة أو غير المكتملة؛',
  'request that unlawful information be blocked, erased or no longer processed;':
    'طلب حجب المعلومات غير القانونية أو محوها أو وقف معالجتها؛',
  'object to processing that may cause unwarranted material or moral harm;':
    'الاعتراض على معالجة قد تسبب ضرراً مادياً أو معنوياً غير مبرر؛',
  'object to direct marketing free of charge; and':
    'الاعتراض على التسويق المباشر دون مقابل؛ و',
  'withdraw consent where processing is based on consent.':
    'سحب الموافقة عندما تستند المعالجة إليها.',
  'To exercise a right, email': 'لممارسة أحد الحقوق، راسلوا',
  '. We may ask for information reasonably necessary to confirm your identity and locate the relevant records. You may also lodge a complaint with Bahrain’s':
    '. قد نطلب معلومات معقولة للتحقق من هويتكم وتحديد السجلات ذات الصلة. كما يمكنكم تقديم شكوى إلى',
  'Personal Data Protection Authority': 'هيئة حماية البيانات الشخصية في البحرين',
  'SSS does not currently use advertising cookies or website analytics cookies. Our hosting provider may use strictly necessary technologies or server logs to deliver and secure the website.':
    'لا تستخدم SSS حالياً ملفات تعريف ارتباط إعلانية أو تحليلية. وقد يستخدم مزود الاستضافة تقنيات ضرورية حصراً أو سجلات خادم لتقديم الموقع وتأمينه.',
  'The contact page includes an embedded Google Map. When the map loads, your browser connects directly to Google. Google may receive technical information such as your IP address, browser and device information, the page URL and interactions with the map, and may use cookies or similar technologies according to the':
    'تتضمن صفحة الاتصال خريطة Google مدمجة. عند تحميلها يتصل متصفحكم مباشرة بـ Google، التي قد تتلقى معلومات تقنية مثل عنوان بروتوكول الإنترنت وبيانات المتصفح والجهاز ورابط الصفحة والتفاعلات مع الخريطة، وقد تستخدم ملفات تعريف ارتباط وفق',
  'Google Privacy Policy': 'سياسة خصوصية Google',
  'You can manage or block cookies through your browser settings, although blocking certain technologies may affect third-party features such as the map.':
    'يمكنكم إدارة ملفات تعريف الارتباط أو حجبها من إعدادات المتصفح، علماً بأن حجب بعض التقنيات قد يؤثر في ميزات الأطراف الثالثة مثل الخريطة.',
  'This website provides business-to-business information and is not directed to children. We do not knowingly request personal information from anyone under 18. If you believe a child has submitted personal information, please contact us so that we can review and, where appropriate, delete it.':
    'يقدم هذا الموقع معلومات موجهة للأعمال وليس موجهاً للأطفال. ولا نطلب عن علم معلومات شخصية من أي شخص دون 18 عاماً. إذا اعتقدتم أن طفلاً قدم معلومات شخصية، يرجى التواصل معنا لمراجعتها وحذفها عند الاقتضاء.',
  'This website may link to websites operated by manufacturers, partners or other third parties. Their privacy practices are governed by their own policies. We encourage you to review those policies before providing personal information to an external website.':
    'قد يتضمن الموقع روابط لمواقع يديرها مصنعون أو شركاء أو أطراف ثالثة. تخضع ممارسات الخصوصية لديهم لسياساتهم الخاصة، ونشجعكم على مراجعتها قبل تقديم معلومات شخصية إلى موقع خارجي.',
  'We may update this policy when our website, service providers or legal obligations change. The revised version will be published on this page and identified by a new “Last updated” date. Material changes may also be highlighted elsewhere on the website where appropriate.':
    'قد نحدث هذه السياسة عند تغير الموقع أو مزودي الخدمات أو الالتزامات القانونية. وستُنشر النسخة المنقحة في هذه الصفحة مع تاريخ جديد لآخر تحديث، وقد نبرز التغييرات الجوهرية في مواضع أخرى من الموقع عند الاقتضاء.',
  'Questions, concerns and requests concerning this policy or your personal information can be sent to:':
    'يمكن إرسال الأسئلة والمخاوف والطلبات المتعلقة بهذه السياسة أو معلوماتكم الشخصية إلى:',
  'Email:': 'البريد الإلكتروني:',
  'Telephone:': 'الهاتف:',

  // Terms of use
  'Website terms': 'شروط الموقع',
  'The conditions for using this website.': 'الشروط المنظمة لاستخدام هذا الموقع.',
  'These terms explain how you may use the Salahuddin Softtech Solutions website and the limits that apply to its content and availability.':
    'توضح هذه الشروط كيفية استخدام موقع صلاح الدين سوفتك سوليوشنس والقيود التي تنطبق على محتواه وتوافره.',
  'Terms information': 'معلومات الشروط',
  '1. About these terms': '1. حول هذه الشروط',
  '2. Using this website': '2. استخدام هذا الموقع',
  '3. Website information': '3. معلومات الموقع',
  '4. Products, services and quotations': '4. المنتجات والخدمات وعروض الأسعار',
  '5. Intellectual property': '5. الملكية الفكرية',
  '6. Third-party names and materials': '6. أسماء ومواد الأطراف الثالثة',
  '7. External links and services': '7. الروابط والخدمات الخارجية',
  '8. Messages and privacy': '8. الرسائل والخصوصية',
  '9. Availability and security': '9. التوافر والأمان',
  '10. Disclaimers and liability': '10. إخلاء المسؤولية وحدودها',
  '11. Changes to these terms': '11. التغييرات على هذه الشروط',
  '12. Governing law and contact': '12. القانون الحاكم والتواصل',
  'You may use this website for lawful business and informational purposes. Website content is not a binding quotation or contract, and you may not copy, disrupt or misuse the website.':
    'يمكنكم استخدام هذا الموقع لأغراض تجارية ومعلوماتية مشروعة. لا يشكل محتوى الموقع عرض سعر أو عقداً ملزماً، ولا يجوز نسخ الموقع أو تعطيله أو إساءة استخدامه.',
  'This website is operated by Salahuddin Softtech Solutions (“SSS”, “we”, “us” or “our”), a technology company based in the Kingdom of Bahrain.':
    'تدير هذا الموقع صلاح الدين سوفتك سوليوشنس («SSS» أو «نحن» أو «لنا»)، وهي شركة تقنية مقرها مملكة البحرين.',
  'By accessing or using this website, you agree to these Terms of Use. If you do not agree, please do not use the website. These terms apply only to the website and do not replace the separate commercial terms governing products or services supplied by SSS.':
    'بدخولكم إلى هذا الموقع أو استخدامه، فإنكم توافقون على شروط الاستخدام هذه. إذا لم توافقوا عليها، يرجى عدم استخدام الموقع. تنطبق هذه الشروط على الموقع فقط ولا تحل محل الشروط التجارية المنفصلة التي تحكم المنتجات أو الخدمات التي تقدمها SSS.',
  'You may view and use the website for lawful personal or business purposes, including learning about SSS, reviewing our capabilities and contacting us about a potential requirement.':
    'يمكنكم تصفح الموقع واستخدامه لأغراض شخصية أو تجارية مشروعة، بما في ذلك التعرف على SSS ومراجعة قدراتنا والتواصل معنا بشأن احتياج محتمل.',
  'You must not:': 'يجب ألا تقوموا بما يلي:',
  'use the website in breach of any applicable law or another person’s rights;':
    'استخدام الموقع بالمخالفة لأي قانون سارٍ أو حقوق أي شخص آخر؛',
  'attempt to gain unauthorised access to the website, its server, accounts or connected systems;':
    'محاولة الوصول غير المصرح إلى الموقع أو خادمه أو حساباته أو الأنظمة المتصلة به؛',
  'introduce malware, malicious code, automated attacks or any material intended to damage or disrupt the website;':
    'إدخال برمجيات خبيثة أو شفرات ضارة أو هجمات آلية أو أي مادة تهدف إلى إتلاف الموقع أو تعطيله؛',
  'overload, probe, scan, test or circumvent the website’s security without our prior written permission;':
    'تحميل الموقع فوق طاقته أو فحصه أو مسحه أو اختبار أمنه أو التحايل عليه دون إذن كتابي مسبق؛',
  'use automated tools to scrape, extract or reproduce substantial parts of the website;':
    'استخدام أدوات آلية لاستخراج أو نسخ أجزاء جوهرية من الموقع؛',
  'misrepresent your identity or affiliation when contacting us; or':
    'تقديم هوية أو صفة غير صحيحة عند التواصل معنا؛ أو',
  'use website content to create a misleading impression that SSS endorses you, your organisation or your products.':
    'استخدام محتوى الموقع لإعطاء انطباع مضلل بأن SSS تؤيدكم أو تؤيد مؤسستكم أو منتجاتكم.',
  'We aim to keep the website useful and accurate, but its content is provided for general information. Product features, compatibility, licensing models, manufacturer relationships, service coverage, availability and other details may change.':
    'نسعى إلى إبقاء الموقع مفيداً ودقيقاً، لكن محتواه مقدم لأغراض معلوماتية عامة. وقد تتغير خصائص المنتجات وتوافقها ونماذج الترخيص وعلاقات المصنعين ونطاق الخدمات وتوافرها وغيرها من التفاصيل.',
  'You should not rely on the website as technical, legal, financial or other professional advice. Please contact us for information specific to your organisation, project, systems or intended use.':
    'ينبغي عدم الاعتماد على الموقع بوصفه مشورة تقنية أو قانونية أو مالية أو مهنية. يرجى التواصل معنا للحصول على معلومات خاصة بمؤسستكم أو مشروعكم أو أنظمتكم أو استخدامكم المقصود.',
  'Nothing on this website is a binding offer, quotation, guarantee of availability or commitment to supply a particular product or service. A request submitted through the website does not create a customer, supplier, advisory or contractual relationship.':
    'لا يشكل أي محتوى في هذا الموقع عرضاً أو عرض سعر ملزماً أو ضماناً للتوافر أو التزاماً بتوريد منتج أو خدمة معينة. ولا ينشئ الطلب المقدم عبر الموقع علاقة عميل أو مورد أو استشارة أو علاقة تعاقدية.',
  'Any purchase, licence, subscription, project, installation, support arrangement or other engagement is subject to the applicable quotation, proposal, purchase order, manufacturer or publisher terms, licence terms, statement of work, service agreement or signed contract. If those terms conflict with this page, the terms governing that engagement will take priority for that engagement.':
    'تخضع أي عملية شراء أو ترخيص أو اشتراك أو مشروع أو تركيب أو ترتيب دعم أو تعامل آخر لعرض السعر أو المقترح أو أمر الشراء أو شروط المصنع أو الناشر أو الترخيص أو نطاق العمل أو اتفاقية الخدمة أو العقد الموقع ذي الصلة. وإذا تعارضت تلك الشروط مع هذه الصفحة، تكون الأولوية للشروط التي تحكم ذلك التعامل.',
  'Unless stated otherwise, SSS owns or is authorised to use the website’s design, layout, text, graphics, illustrations, photographs, software and other original content. That material is protected by applicable copyright, trademark and other intellectual-property laws.':
    'ما لم يُذكر خلاف ذلك، تملك SSS أو يحق لها استخدام تصميم الموقع وتخطيطه ونصوصه ورسوماته وصوره وبرمجياته ومحتواه الأصلي الآخر. وهذه المواد محمية بقوانين حقوق النشر والعلامات التجارية والملكية الفكرية السارية.',
  'You may view the website and print or save a reasonable extract for your own internal, non-commercial reference. You may not reproduce, republish, modify, distribute, sell, license, frame or commercially exploit website content without our prior written permission or another lawful basis.':
    'يمكنكم تصفح الموقع وطباعة أو حفظ مقتطف معقول للرجوع الداخلي غير التجاري. ولا يجوز نسخ محتوى الموقع أو إعادة نشره أو تعديله أو توزيعه أو بيعه أو ترخيصه أو تضمينه أو استغلاله تجارياً دون إذن كتابي مسبق أو أساس قانوني آخر.',
  'Product names, logos, trademarks, images and other materials belonging to manufacturers, publishers, partners or customers remain the property of their respective owners. Their appearance on this website does not transfer any rights to you.':
    'تظل أسماء المنتجات والشعارات والعلامات التجارية والصور والمواد الأخرى العائدة للمصنعين أو الناشرين أو الشركاء أو العملاء ملكاً لأصحابها. ولا ينقل ظهورها في الموقع أي حقوق إليكم.',
  'References to third-party organisations describe relevant products, relationships or experience. They should not be interpreted as a broader endorsement, warranty or continuing partnership unless expressly stated.':
    'تصف الإشارات إلى مؤسسات أطراف ثالثة منتجات أو علاقات أو خبرات ذات صلة، ولا ينبغي تفسيرها كتأييد أوسع أو ضمان أو شراكة مستمرة ما لم يُذكر ذلك صراحة.',
  'The website may link to or embed services operated by third parties, including manufacturer websites, social platforms and Google Maps. We provide these features for convenience and do not control their content, security, availability or privacy practices.':
    'قد يتضمن الموقع روابط أو خدمات مدمجة تديرها أطراف ثالثة، بما في ذلك مواقع المصنعين والمنصات الاجتماعية وخرائط Google. نوفرها للتسهيل ولا نتحكم في محتواها أو أمنها أو توافرها أو ممارسات الخصوصية لديها.',
  'Visiting an external website or using an embedded service is subject to that provider’s own terms and policies. A link does not necessarily mean that SSS endorses all content, products or opinions available through that service.':
    'تخضع زيارة موقع خارجي أو استخدام خدمة مدمجة لشروط وسياسات ذلك المزود. ولا يعني وجود رابط بالضرورة أن SSS تؤيد كل المحتوى أو المنتجات أو الآراء المتاحة من خلاله.',
  'Information submitted through our contact form must be accurate and lawful. Do not send passwords, payment-card details, harmful code, confidential information you are not authorised to disclose, or unnecessary sensitive personal information.':
    'يجب أن تكون المعلومات المقدمة عبر نموذج الاتصال دقيقة ومشروعة. لا ترسلوا كلمات مرور أو بيانات بطاقات دفع أو شفرات ضارة أو معلومات سرية غير مصرح لكم بالإفصاح عنها أو معلومات شخصية حساسة غير ضرورية.',
  'We handle personal information as described in our':
    'نتعامل مع المعلومات الشخصية كما هو موضح في',
  '. Unless we have separately agreed to a confidentiality obligation, sending a message through the website does not by itself create a confidential, fiduciary or advisory relationship.':
    '. وما لم نتفق بشكل منفصل على التزام بالسرية، فإن إرسال رسالة عبر الموقع لا ينشئ بذاته علاقة سرية أو ائتمانية أو استشارية.',
  'We may update, suspend, restrict or withdraw any part of the website without notice, including for maintenance, security or operational reasons. We do not promise that the website will always be available, uninterrupted or free from errors.':
    'يجوز لنا تحديث أي جزء من الموقع أو تعليقه أو تقييده أو سحبه دون إشعار، بما في ذلك لأسباب الصيانة أو الأمن أو التشغيل. ولا نضمن أن يكون الموقع متاحاً دائماً أو دون انقطاع أو أخطاء.',
  'We take reasonable steps to protect the website, but internet services cannot be guaranteed to be completely secure or free from harmful components. You are responsible for using appropriate device, browser, network and malware protections.':
    'نتخذ خطوات معقولة لحماية الموقع، لكن لا يمكن ضمان الأمان الكامل لخدمات الإنترنت أو خلوها من المكونات الضارة. وأنتم مسؤولون عن استخدام حماية مناسبة للأجهزة والمتصفح والشبكة والبرمجيات الخبيثة.',
  'To the fullest extent permitted by applicable law, the website and its content are provided on an “as available” basis without warranties about completeness, accuracy, availability, fitness for a particular purpose or non-infringement.':
    'إلى أقصى حد يسمح به القانون، يُقدم الموقع ومحتواه على أساس «حسب التوافر» دون ضمانات بشأن الاكتمال أو الدقة أو التوافر أو الملاءمة لغرض معين أو عدم التعدي.',
  'To the fullest extent permitted by applicable law, SSS will not be liable for indirect or consequential loss, loss of profit, revenue, business, opportunity, data or goodwill arising solely from access to, reliance on, or inability to use this website or an external website linked from it.':
    'إلى أقصى حد يسمح به القانون، لا تتحمل SSS مسؤولية الخسائر غير المباشرة أو التبعية أو خسارة الأرباح أو الإيرادات أو الأعمال أو الفرص أو البيانات أو السمعة الناشئة حصراً عن الوصول إلى الموقع أو الاعتماد عليه أو تعذر استخدامه أو استخدام موقع خارجي مرتبط به.',
  'Nothing in these terms excludes or limits liability that cannot lawfully be excluded or limited. Any liability connected with products or services supplied by SSS is governed by the applicable commercial agreement rather than this website-only limitation.':
    'لا تستبعد هذه الشروط أو تحد أي مسؤولية لا يجوز قانوناً استبعادها أو تقييدها. وتخضع أي مسؤولية مرتبطة بمنتجات أو خدمات تقدمها SSS للاتفاق التجاري المعمول به، لا لهذا القيد الخاص بالموقع.',
  'We may revise these terms when the website, our services or legal requirements change. The revised terms will be published on this page with an updated date. Continued use of the website after a revision means the revised terms apply from their effective date.':
    'يجوز لنا مراجعة هذه الشروط عند تغير الموقع أو خدماتنا أو المتطلبات القانونية. وستُنشر الشروط المنقحة في هذه الصفحة بتاريخ محدث. ويعني استمرار استخدام الموقع بعد المراجعة سريان الشروط المنقحة من تاريخ نفاذها.',
  'These terms and any non-contractual dispute arising from use of this website are governed by the laws of the Kingdom of Bahrain. Subject to any mandatory legal rights or procedures, the courts of the Kingdom of Bahrain will have jurisdiction over such disputes.':
    'تخضع هذه الشروط وأي نزاع غير تعاقدي ناشئ عن استخدام الموقع لقوانين مملكة البحرين. ومع مراعاة أي حقوق أو إجراءات قانونية إلزامية، تختص محاكم مملكة البحرين بهذه النزاعات.',
  'Questions about these terms may be sent to:':
    'يمكن إرسال الأسئلة المتعلقة بهذه الشروط إلى:',
  "Tell us about your project. Whether it's software, scanning, hardware, or a full digital transformation — we'll find the right solution.":
    'حدثونا عن مشروعكم. سواء كان برمجيات أو مسحاً أو أجهزة أو تحولاً رقمياً متكاملاً، سنجد لكم الحل المناسب.',

  // About
  'About SSS': 'عن SSS',
  'Serving Bahrain & the GCC Since 1999': 'نخدم البحرين ودول الخليج منذ 1999',
  'For over 25 years, we have helped organisations across Bahrain and the Gulf access the right technology, expert support, and reliable solutions to build better, safer, and more efficient businesses.':
    'على مدى أكثر من 25 عاماً، ساعدنا مؤسسات في البحرين والخليج على الوصول إلى التقنية المناسبة والدعم المتخصص والحلول الموثوقة لبناء أعمال أفضل وأكثر أماناً وكفاءة.',
  'Our Story': 'قصتنا',
  'Built in Bahrain. Trusted Across the Gulf.': 'انطلقنا من البحرين. ونلنا ثقة الخليج.',
  'Salahuddin Softtech Solutions was founded in Bahrain with a straightforward purpose: to give local organisations access to the same world-class technology available to firms anywhere in the world, backed by people who understand the regional context.':
    'تأسست صلاح الدين سوفتك سوليوشنس في البحرين بهدف واضح: تمكين المؤسسات المحلية من الوصول إلى تقنيات عالمية المستوى مماثلة لما هو متاح للشركات حول العالم، بدعم من فريق يفهم السياق الإقليمي.',
  'Over 25 years, that purpose has not changed. What has changed is the scope. From our roots as an Autodesk and Bentley reseller, SSS has grown into a full-spectrum technology partner adding laser scanning, ground penetrating radar, enterprise hardware, cybersecurity, web development, and AI solutions to a portfolio that now serves over 500 organisations.':
    'لم يتغير هذا الهدف خلال أكثر من 25 عاماً، لكن نطاق عملنا اتسع. فمن جذورنا كموزع لأوتوديسك وبنتلي، تطورت SSS إلى شريك تقني متكامل يضيف المسح الليزري والرادار المخترق للأرض وأجهزة المؤسسات والأمن السيبراني وتطوير الويب وحلول الذكاء الاصطناعي إلى محفظة تخدم اليوم أكثر من 500 مؤسسة.',
  'Our clients include major aviation, energy, education, government, and construction organisations across Bahrain. What they have in common is a demand for technology that actually works, delivered by a team they can trust when something goes wrong.':
    'يشمل عملاؤنا مؤسسات كبرى في الطيران والطاقة والتعليم والحكومة والإنشاء في البحرين. ويجمعهم طلب واحد: تقنية تعمل فعلاً، يقدمها فريق يمكن الوثوق به عند الحاجة.',
  'Years of Excellence': 'عاماً من التميز',
  'Proudly serving Bahrain since 1999.': 'نخدم البحرين بفخر منذ 1999.',
  'Companies Served': 'شركة مخدومة',
  'Across a wide range of industries.': 'عبر مجموعة واسعة من القطاعات.',
  'Gulf-Wide Reach': 'حضور في الخليج',
  'Trusted by businesses across Bahrain and the GCC.':
    'موثوقون لدى مؤسسات في البحرين ودول الخليج.',
  'Authorised & Certified': 'معتمدون ومؤهلون',
  'Partners with leading global technology brands.':
    'شركاء لأبرز العلامات التقنية العالمية.',
  'Our Values': 'قيمنا',
  'What We Stand For.': 'المبادئ التي نؤمن بها.',
  'At Salahuddin Software Solutions, our work is guided by a set of principles that shape every project, partnership, and decision. These values define how we collaborate with our clients and how we deliver technology that lasts.':
    'في صلاح الدين سوفتك سوليوشنس، توجه عملنا مجموعة من المبادئ التي تشكل كل مشروع وشراكة وقرار. وتحدد هذه القيم كيفية تعاوننا مع عملائنا وتقديمنا لتقنيات تدوم.',
  Integrity: 'النزاهة',
  'We do what is right, always, with honesty and transparency guiding every relationship.':
    'نفعل الصواب دائماً، وتوجّه الصراحة والشفافية كل علاقة نبنيها.',
  'Customer Focus': 'التركيز على العميل',
  'Our clients success comes first. We listen closely, adapt quickly, and go the extra mile.':
    'نجاح عملائنا أولويتنا. نصغي بعناية، ونتكيف بسرعة، ونبذل جهداً إضافياً.',
  Excellence: 'التميز',
  'We hold every solution to a high standard, delivering careful work with consistent quality.':
    'نخضع كل حل لمعايير عالية، ونقدم عملاً متقناً بجودة ثابتة.',
  Innovation: 'الابتكار',
  'We embrace change and keep investing in practical technologies, tools, and better ideas.':
    'نتبنى التغيير ونواصل الاستثمار في التقنيات العملية والأدوات والأفكار الأفضل.',
  Partnership: 'الشراكة',
  'We build lasting partnerships through trust, reliable support, and shared long-term growth.':
    'نبني شراكات مستدامة من خلال الثقة والدعم الموثوق والنمو المشترك طويل الأمد.',
  'Our Team': 'فريقنا',
  'The People Behind the Solutions.': 'الأشخاص وراء الحلول.',
  'SSS is a bilingual, Bahrain-based team of certified engineers, software specialists, project consultants, and field technicians. Every member of the team is trained and authorised on the platforms and services we sell because we only recommend what we understand.':
    'SSS فريق ثنائي اللغة مقره البحرين، يضم مهندسين معتمدين ومتخصصي برمجيات ومستشاري مشاريع وفنيين ميدانيين. وكل عضو في الفريق مدرّب ومعتمد على المنصات والخدمات التي نقدمها، لأننا لا نوصي إلا بما نفهمه جيداً.',
  Chairman: 'رئيس مجلس الإدارة',
  'Ahmed Salahuddin': 'أحمد صلاح الدين',
  'Managing Director': 'المدير العام',
  'Fahad Salahuddin': 'فهد صلاح الدين',
  'Director of R&D': 'مدير البحث والتطوير',
  'Marketing Director': 'مدير التسويق',
  'Bader Salahuddin': 'بدر صلاح الدين',
  "Let's build something great together.": 'لنبنِ شيئاً مميزاً معاً.',
  'We would love to learn more about your goals and how we can help you achieve them.':
    'يسعدنا أن نتعرف أكثر على أهدافكم وكيف يمكننا مساعدتكم على تحقيقها.',
  'Contact Our Team →': 'تواصل مع فريقنا ←',

  // Contact
  'Get In Touch': 'تواصل معنا',
  "Let's help each other grow": 'لنتعاون على النمو',
  "Have a question, need expert advice, or ready to start your next project? We're here to help. Get in touch with our team and we'll get back to you as soon as possible.":
    'لديكم سؤال أو تحتاجون إلى مشورة متخصصة أو تستعدون لبدء مشروعكم القادم؟ نحن هنا للمساعدة. تواصلوا مع فريقنا وسنرد عليكم في أقرب وقت ممكن.',
  'Send Us a Message': 'أرسل لنا رسالة',
  "Fill out the form below and we'll get back to you.":
    'املأ النموذج أدناه وسنتواصل معك.',
  'Full Name': 'الاسم الكامل',
  'Email Address': 'البريد الإلكتروني',
  'Phone Number': 'رقم الهاتف',
  'Company Name': 'اسم الشركة',
  'How can we help?': 'كيف يمكننا مساعدتك؟',
  'What would you like to inquire about?': 'ما الذي ترغب في الاستفسار عنه؟',
  'What would you like a quote for?': 'ما الذي ترغب في الحصول على عرض سعر له؟',
  'I would like to:': 'أرغب في:',
  Inquire: 'استفسار',
  Inquiry: 'استفسار',
  Quote: 'عرض سعر',
  'General Inquiry': 'استفسار عام',
  'Bentley Systems': 'بنتلي سيستمز',
  Lumion: 'لوميُن',
  'Oracle Primavera': 'أوراكل بريمافيرا',
  SketchUp: 'سكتش أب',
  'Ground Penetrating Radar': 'الرادار المخترق للأرض',
  'App & AI Solutions': 'حلول التطبيقات والذكاء الاصطناعي',
  Careers: 'الوظائف',
  'Your Message': 'رسالتك',
  Send: 'إرسال',
  Sending: 'جارٍ الإرسال',
  'Sending...': 'جارٍ الإرسال...',
  '(optional)': '(اختياري)',
  'Include the country code, for example +973 1727 3030.':
    'أدخل رمز الدولة، مثل +973 1727 3030.',
  'Please enter your full name.': 'يرجى إدخال الاسم الكامل.',
  'Please enter your email address.': 'يرجى إدخال البريد الإلكتروني.',
  'Please enter a valid email address, such as name@company.com.':
    'يرجى إدخال بريد إلكتروني صحيح، مثل name@company.com.',
  'Please enter a valid phone number including the country code.':
    'يرجى إدخال رقم هاتف صحيح يتضمن رمز الدولة.',
  'Please select how we can help.': 'يرجى تحديد كيف يمكننا مساعدتك.',
  'Please enter your message.': 'يرجى إدخال رسالتك.',
  'Please enter at least 20 characters.': 'يرجى إدخال 20 حرفاً على الأقل.',
  '20–4,000 characters': 'من 20 إلى 4,000 حرف',
  'Loading security check...': 'جارٍ تحميل التحقق الأمني...',
  'Security check could not load. Check your connection or content blocker.':
    'تعذر تحميل التحقق الأمني. تحقق من اتصالك أو أداة حظر المحتوى.',
  'Security check complete.': 'اكتمل التحقق الأمني.',
  'Complete the security check before sending.': 'أكمل التحقق الأمني قبل الإرسال.',
  'Cloudflare, which provides the Turnstile service used to protect the contact form against automated abuse;':
    'كلاودفلير، التي توفر خدمة Turnstile المستخدمة لحماية نموذج التواصل من الإساءة الآلية؛',
  'Please complete the required fields and correct any highlighted errors.':
    'يرجى إكمال الحقول المطلوبة وتصحيح الأخطاء الموضحة.',
  'Please wait for the security check to finish and try again.':
    'يرجى انتظار اكتمال التحقق الأمني ثم المحاولة مرة أخرى.',
  'The security check could not load. Check your connection or content blocker and try again.':
    'تعذر تحميل التحقق الأمني. تحقق من اتصالك أو أداة حظر المحتوى ثم حاول مرة أخرى.',
  'Your message has been sent successfully.': 'تم إرسال رسالتكم بنجاح.',
  'Please complete the security check and try again.':
    'يرجى إكمال التحقق الأمني ثم المحاولة مرة أخرى.',
  'Your message could not be sent. Please try again.':
    'تعذر إرسال رسالتكم. يرجى المحاولة مرة أخرى.',
  'By sending this form, you acknowledge that we will use your information to respond to your enquiry as described in our':
    'بإرسال هذا النموذج، فإنك تقر بأننا سنستخدم معلوماتك للرد على استفسارك كما هو موضح في',
  'Find Us': 'موقعنا',
  'Map showing Salahuddin Softtech Solutions in Manama':
    'خريطة توضح موقع صلاح الدين سوفتك سوليوشنس في المنامة',
  'Salahuddin Softtech Solutions location map':
    'خريطة موقع صلاح الدين سوفتك سوليوشنس',
  'P.O. Box 846, Manama': 'ص.ب. 846، المنامة',
  'Or Contact Us Directly': 'أو تواصل معنا مباشرة',
  'Request a Callback': 'اطلب معاودة الاتصال',

  // Software licensing
  'Design. Build. Deliver. Smarter.': 'صمّم. ابنِ. أنجز. بذكاء أكبر.',
  'We provide industry-leading AEC software and licensing solutions, backed by expert training, implementation, and ongoing support to help you deliver projects with confidence.':
    'نوفر برمجيات وتراخيص رائدة لقطاعات العمارة والهندسة والإنشاء، مدعومة بتدريب متخصص وتنفيذ احترافي ودعم مستمر لمساعدتكم على إنجاز المشاريع بثقة.',
  'Authorized reseller': 'موزع معتمد',
  'of global AEC brands': 'لعلامات عالمية في قطاع AEC',
  'Expert training': 'تدريب متخصص',
  'and certification': 'وشهادات معتمدة',
  'Local support': 'دعم محلي',
  'you can rely on': 'يمكنكم الاعتماد عليه',
  Implementation: 'تنفيذ',
  'and customization': 'وتخصيص',
  'Flexible licensing': 'تراخيص مرنة',
  options: 'وخيارات متعددة',
  'Why Modern AEC Software Matters': 'لماذا تهم برمجيات العمارة والهندسة والإنشاء الحديثة',
  'The right software powers better decisions, stronger collaboration, and more successful project outcomes.':
    'تدعم البرمجيات المناسبة قرارات أفضل وتعاوناً أقوى ونتائج أكثر نجاحاً للمشاريع.',
  'Reduce Design Errors': 'تقليل أخطاء التصميم',
  'Detect clashes early and minimize rework.':
    'اكتشاف التعارضات مبكراً وتقليل إعادة العمل.',
  'Deliver Projects Faster': 'إنجاز المشاريع بسرعة أكبر',
  'Automate tasks and streamline workflows.': 'أتمتة المهام وتبسيط سير العمل.',
  'Improve Collaboration': 'تحسين التعاون',
  'Connect teams and data across every stage.':
    'ربط الفرق والبيانات في جميع مراحل المشروع.',
  'Future-proof Your Business': 'تهيئة أعمالكم للمستقبل',
  'Adopt digital workflows that scale with you.':
    'اعتماد مسارات عمل رقمية تنمو مع أعمالكم.',
  'Software We Provide': 'البرمجيات التي نوفرها',
  'AutoCAD, Revit, Civil 3D, Navisworks, InfraWorks and more.':
    'أوتوكاد وريفيت وسيفيل ثري دي ونافيسوركس وإنفراوركس وغيرها.',
  'Creative Cloud for design, visualization, documentation and marketing.':
    'كريتيف كلاود للتصميم والتصور والتوثيق والتسويق.',
  'MicroStation, OpenBuildings, ProjectWise and infrastructure tools.':
    'مايكروستيشن وأوبن بيلدنغز وبروجكت وايز وأدوات البنية التحتية.',
  '3D modeling made simple, fast and practical for project teams.':
    'نمذجة ثلاثية الأبعاد بسيطة وسريعة وعملية لفرق المشاريع.',
  'Real-time rendering and visualization workflows made easy.':
    'تصيير آني ومسارات عمل مبسطة للتصور المرئي.',
  'Project planning, scheduling and portfolio control.':
    'تخطيط المشاريع وجدولتها وإدارة المحافظ.',
  'Licensing is Just the Beginning': 'الترخيص هو البداية فقط',
  'Every software purchase through SSS comes with access to authorised training delivered by certified instructors. Whether you need onboarding for a new team, advanced workflow training, or a bespoke implementation programme, we build it around your project environment, not a generic syllabus.':
    'كل عملية شراء برمجيات عبر SSS تمنحكم إمكانية الوصول إلى تدريب معتمد يقدمه مدربون مؤهلون. سواء احتجتم إلى تهيئة فريق جديد أو تدريب متقدم على سير العمل أو برنامج تنفيذ مخصص، نصممه حول بيئة مشروعكم لا وفق منهج عام.',
  'On-site classroom training across Bahrain and the GCC':
    'تدريب حضوري في البحرين ودول الخليج',
  'Remote and hybrid sessions': 'جلسات عن بُعد وهجينة',
  'Custom workflow-specific modules': 'وحدات مخصصة لمسارات العمل',
  'Autodesk Authorised Training Centre programmes':
    'برامج مركز تدريب أوتوديسك المعتمد',
  'Choosing the Right License': 'اختيار الترخيص المناسب',
  'Software licensing has changed significantly over the past few years. SSS helps organisations navigate subscription models, token-based access, multi-seat agreements, and education pricing, ensuring you pay only for what you need and nothing you do not.':
    'تغيرت تراخيص البرمجيات كثيراً خلال الأعوام الأخيرة. تساعد SSS المؤسسات على فهم نماذج الاشتراك والوصول القائم على الرموز واتفاقيات المقاعد المتعددة وأسعار التعليم، لضمان دفع تكلفة ما تحتاجونه فقط.',
  'Vendor-neutral licensing advice': 'مشورة ترخيص محايدة بين الموردين',
  'Optimised for your budget': 'خيارات محسنة وفق ميزانيتكم',
  'Flexible contracts that scale': 'عقود مرنة قابلة للتوسع',
  'Local support throughout the licence lifecycle':
    'دعم محلي طوال دورة حياة الترخيص',
  'Understand Your Needs': 'فهم احتياجاتكم',
  'We assess your goals and challenges.': 'نقيّم أهدافكم وتحدياتكم.',
  'Recommend The Right Tools': 'ترشيح الأدوات المناسبة',
  'We advise the best software for you.': 'نوصي بالبرمجيات الأنسب لكم.',
  'License & Procurement': 'الترخيص والمشتريات',
  'We handle licensing and procurement.': 'نتولى إجراءات الترخيص والشراء.',
  'Implement & Customize': 'التنفيذ والتخصيص',
  'We set up and tailor to your workflow.': 'نهيئ الحل ونخصصه لسير عملكم.',
  'Train Your Team': 'تدريب فريقكم',
  'Hands-on training for lasting impact.': 'تدريب عملي يحقق أثراً مستداماً.',
  'Support & Optimize': 'الدعم والتحسين',
  'Ongoing support to keep you ahead.': 'دعم مستمر ليبقيكم في المقدمة.',
  'Architecture & Design Firms': 'مكاتب العمارة والتصميم',
  'Real Estate & Developers': 'العقارات والمطورون',
  'Infrastructure & Utilities': 'البنية التحتية والمرافق',
  'Manufacturing & Industrial': 'التصنيع والقطاع الصناعي',
  'Construction & Contractors': 'الإنشاء والمقاولون',
  'Government & Public Sector': 'الحكومة والقطاع العام',
  'Ready to equip your team with the best?': 'مستعدون لتزويد فريقكم بالأفضل؟',
  "Let's find the right software solution for your project.":
    'لنجد الحل البرمجي المناسب لمشروعكم.',

  // IT and hardware
  'IT & Hardware Supply': 'توريد تقنية المعلومات والأجهزة',
  'Enterprise IT & Hardware': 'تقنية المعلومات وأجهزة المؤسسات',
  'Locally Supplied. Fully Supported.': 'توريد محلي. دعم متكامل.',
  "Authorised supply of workstations, networking equipment, and peripherals from the world's leading manufacturers, configured for your environment and backed by our local team.":
    'توريد معتمد لمحطات العمل ومعدات الشبكات والملحقات من أبرز المصنعين العالميين، مهيأة لبيئتكم ومدعومة بفريقنا المحلي.',
  'Speak to Our Team →': 'تحدث مع فريقنا ←',
  'Authorised supplier': 'مورد معتمد',
  'of global brands': 'لعلامات عالمية',
  'Configured for': 'مهيأة حسب',
  'your environment': 'بيئة عملكم',
  'Fast delivery': 'توصيل سريع',
  'to Bahrain & GCC': 'إلى البحرين والخليج',
  'End-to-end supply': 'توريد متكامل',
  'setup & support': 'وتهيئة ودعم',
  'One Supplier. Zero Hassle.': 'مورد واحد. بلا تعقيد.',
  'Sourcing enterprise hardware in Bahrain should not mean managing five different vendors. SSS consolidates your hardware procurement into a single accountable relationship. We supply, configure, deliver, and support.':
    'لا ينبغي أن يعني شراء أجهزة المؤسسات في البحرين إدارة عدة موردين. توحد SSS مشتريات أجهزتكم ضمن علاقة واحدة واضحة المسؤولية؛ فنحن نورّد ونهيئ ونسلّم وندعم.',
  'Enterprise VR Solutions.': 'حلول الواقع الافتراضي للمؤسسات.',
  'Equip your teams with immersive technology built for training, education and professional environments. SSS supplies VR headsets alongside dedicated charging, storage and sanitisation stations to keep your devices ready, protected and performing at their best.':
    'زوّد فرقكم بتقنيات واقع افتراضي غامرة صُممت للتدريب والتعليم والبيئات المهنية. توفر SSS نظارات الواقع الافتراضي إلى جانب محطات شحن وتخزين وتعقيم مخصصة، للحفاظ على جاهزية أجهزتكم وحمايتها وأفضل أداء لها.',
  'VR Headsets': 'نظارات الواقع الافتراضي',
  'High-performance devices for training, simulation and immersive experiences.':
    'أجهزة عالية الأداء للتدريب والمحاكاة والتجارب الغامرة.',
  'Charging & Storage': 'الشحن والتخزين',
  'Secure multi-device charging and storage to keep equipment organised and ready.':
    'شحن وتخزين آمنان لعدة أجهزة للحفاظ على تنظيم المعدات وجاهزيتها.',
  Sanitisation: 'التعقيم',
  'Built-in UV sanitisation to ensure devices are clean, hygienic and safe to use.':
    'تعقيم مدمج بالأشعة فوق البنفسجية لضمان نظافة الأجهزة وصحتها وسلامة استخدامها.',
  'Single point of contact': 'نقطة اتصال واحدة',
  'for your entire hardware stack': 'لكامل منظومة أجهزتكم',
  'Reliable delivery': 'تسليم موثوق',
  'and installation': 'وتركيب احترافي',
  'Pre-sales consultancy': 'استشارات ما قبل البيع',
  'to find the right fit': 'لاختيار الأنسب',
  'Local warranty support': 'دعم ضمان محلي',
  'and after-sales service': 'وخدمة ما بعد البيع',
  'Professional configuration': 'تهيئة احترافية',
  'and system build': 'وبناء الأنظمة',
  'Scalable solutions': 'حلول قابلة للتوسع',
  'for growing teams': 'للفرق النامية',
  'ThinkStation and ThinkPad workstations built for engineering and design workflows.':
    'محطات عمل ThinkStation وThinkPad المصممة لمسارات العمل الهندسية والتصميمية.',
  'Enterprise desktops, laptops, and ZBook mobile workstations.':
    'أجهزة مكتبية ومحمولة للمؤسسات ومحطات عمل ZBook متنقلة.',
  'Precision workstations and PowerEdge servers for demanding environments.':
    'محطات عمل Precision وخوادم PowerEdge للبيئات ذات المتطلبات العالية.',
  'Professional monitors and workstation hardware.':
    'شاشات احترافية وأجهزة لمحطات العمل.',
  'Business laptops and desktop solutions.': 'حواسيب محمولة وحلول مكتبية للأعمال.',
  'Professional peripherals and collaboration hardware for modern workplaces.':
    'ملحقات احترافية وأجهزة تعاون لبيئات العمل الحديثة.',
  'Protection Beyond the Purchase.': 'حماية تتجاوز الشراء.',
  'Hardware is only as good as the support behind it. SSS Annual Maintenance Contracts give your IT team a direct line to local expertise across preventive maintenance, priority response, and scheduled servicing.':
    'تكتمل قيمة الأجهزة بالدعم الذي يقف وراءها. تمنح عقود الصيانة السنوية من SSS فريق تقنية المعلومات لديكم وصولاً مباشراً إلى خبرات محلية للصيانة الوقائية والاستجابة ذات الأولوية والخدمة المجدولة.',
  'Scheduled preventive maintenance visits': 'زيارات صيانة وقائية مجدولة',
  'Priority response for critical hardware failures':
    'استجابة ذات أولوية لأعطال الأجهزة الحرجة',
  'Inventory tracking and lifecycle management':
    'تتبع المخزون وإدارة دورة حياة الأجهزة',
  'Local technicians with direct escalation': 'فنيون محليون ومسار تصعيد مباشر',
  'Keep your systems': 'حافظوا على أنظمتكم',
  'running at peak': 'تعمل بأعلى',
  'performance.': 'مستوى من الأداء.',
  'Keep your systems running': 'حافظوا على أنظمتكم لتعمل',
  'at peak performance.': 'بأعلى مستوى من الأداء.',
  'Request an AMC Quote →': 'اطلب عرض عقد صيانة سنوي ←',
  'Who We Supply': 'الجهات التي نورّد لها',
  'Educational Institutions': 'المؤسسات التعليمية',
  'Engineering Firms': 'الشركات الهندسية',
  'Architecture Practices': 'المكاتب المعمارية',
  'Hospitals & Healthcare': 'المستشفيات والرعاية الصحية',
  'Financial Institutions': 'المؤسسات المالية',
  'Oil & Gas Operators': 'مشغلو النفط والغاز',
  'Government Departments': 'الجهات الحكومية',
  'Ready to power your business with the right hardware?':
    'مستعدون لدعم أعمالكم بالأجهزة المناسبة؟',
  "Let's build the right solution for your team.":
    'لنبنِ الحل المناسب لفريقكم.',

  // 3D laser scanning and GPR
  'Capture. Measure. Model. Precisely.': 'التقط. قِس. نمذج. بدقة.',
  'High-accuracy 3D laser scanning and reality capture services that transform complex environments into precise, intelligent data you can trust.':
    'خدمات مسح ليزري ثلاثي الأبعاد والتقاط واقع عالية الدقة تحول البيئات المعقدة إلى بيانات دقيقة وذكية يمكنكم الوثوق بها.',
  'High accuracy': 'دقة عالية',
  'millimetre-level precision': 'بمستوى المليمتر',
  'Fast & efficient': 'سرعة وكفاءة',
  'capture for any project scale': 'لالتقاط المشاريع بأي حجم',
  'Detailed deliverables': 'مخرجات تفصيلية',
  'point clouds, 3D models & more': 'سحب نقطية ونماذج ثلاثية الأبعاد والمزيد',
  'Experienced team': 'فريق ذو خبرة',
  'certified & industry-proven': 'معتمد ومثبت الكفاءة',
  'End-to-end service': 'خدمة متكاملة',
  'from scan to final deliverables': 'من المسح إلى المخرجات النهائية',
  'Accurate Data. Smarter Decisions.': 'بيانات دقيقة. قرارات أذكى.',
  'Our 3D laser scanning services provide precise, reliable data for design, construction, operations and asset management. We capture existing conditions with speed and accuracy, reducing risk and improving project outcomes.':
    'توفر خدمات المسح الليزري ثلاثي الأبعاد لدينا بيانات دقيقة وموثوقة للتصميم والإنشاء والتشغيل وإدارة الأصول. نلتقط الظروف القائمة بسرعة ودقة، لنقلل المخاطر ونحسن نتائج المشاريع.',
  'Existing Conditions Documentation': 'توثيق الظروف القائمة',
  'Capture accurate as-built conditions for renovations, retrofits and expansions.':
    'التقاط دقيق للوضع القائم لأعمال التجديد والتحديث والتوسعة.',
  'BIM & Digital Twins': 'نمذجة معلومات البناء والتوائم الرقمية',
  'High-quality point clouds and models for BIM, clash detection and coordination.':
    'سحب نقطية ونماذج عالية الجودة لنمذجة معلومات البناء وكشف التعارضات والتنسيق.',
  'Construction & Project Control': 'الإنشاء وضبط المشاريع',
  'Track progress, verify work and ensure alignment with design intent.':
    'تتبع التقدم والتحقق من الأعمال وضمان توافقها مع هدف التصميم.',
  'Facility & Asset Management': 'إدارة المرافق والأصول',
  'Create digital twins for operations, lifecycle management and maintenance.':
    'إنشاء توائم رقمية للتشغيل وإدارة دورة الحياة والصيانة.',
  'Our 3D Laser Scanning Process': 'منهجية المسح الليزري ثلاثي الأبعاد',
  'We define objectives, scope and deliverables.': 'نحدد الأهداف والنطاق والمخرجات.',
  'Site Visit & Data Capture': 'زيارة الموقع والتقاط البيانات',
  'On-site scanning using high-precision equipment.':
    'مسح ميداني باستخدام معدات عالية الدقة.',
  'Data Processing': 'معالجة البيانات',
  'Point cloud registration, cleaning and optimisation.':
    'تسجيل السحب النقطية وتنظيفها وتحسينها.',
  'Modeling & Analysis': 'النمذجة والتحليل',
  '3D modeling, QA/QC and validation.':
    'النمذجة ثلاثية الأبعاد وضمان الجودة والتحقق.',
  'Deliver & Support': 'التسليم والدعم',
  'Delivery of final outputs and ongoing support.':
    'تسليم المخرجات النهائية وتقديم الدعم المستمر.',
  'Deliverables You Can Rely On': 'مخرجات يمكنكم الاعتماد عليها',
  'From raw data to intelligent models, we deliver the insights you need.':
    'من البيانات الخام إلى النماذج الذكية، نقدم لكم الرؤى التي تحتاجونها.',
  'Point Clouds': 'السحب النقطية',
  'High-density, accurate point cloud data.': 'بيانات سحب نقطية كثيفة ودقيقة.',
  '3D Models': 'نماذج ثلاثية الأبعاد',
  'BIM-ready 3D models and LOD support.':
    'نماذج ثلاثية الأبعاد جاهزة لنمذجة معلومات البناء ودعم مستويات التفاصيل.',
  '2D Drawings': 'رسومات ثنائية الأبعاد',
  'Plans, sections and elevation sheets.': 'مخططات ومقاطع ولوحات واجهات.',
  'Virtual Tours': 'جولات افتراضية',
  'Immersive walkthroughs and visualisations.': 'جولات غامرة وعروض مرئية.',
  'Reports & Analysis': 'تقارير وتحليلات',
  'Clear insights for confident decisions.': 'رؤى واضحة لاتخاذ قرارات بثقة.',
  'Ground Penetrating Radar (GPR)': 'الرادار المخترق للأرض (GPR)',
  'See beneath the surface with confidence.': 'اكتشف ما تحت السطح بثقة.',
  'Our GPR services deliver non-destructive subsurface investigations, identifying utilities, voids, reinforcement and underground structures with high accuracy and reliability.':
    'تقدم خدمات الرادار المخترق للأرض فحوصاً غير إتلافية لما تحت السطح، لتحديد المرافق والفراغات والتسليح والمنشآت المدفونة بدقة وموثوقية عاليتين.',
  Utility: 'كشف',
  Detection: 'المرافق',
  'Locate underground utilities below you.': 'تحديد مواقع المرافق المدفونة تحت الأرض.',
  Concrete: 'مسح',
  'Detect rebar, tendon and conduit in concrete.':
    'كشف حديد التسليح والكابلات والقنوات داخل الخرسانة.',
  'Void & Anomaly': 'كشف الفراغات',
  'Identify voids, cavities and subsurface anomalies.':
    'تحديد الفراغات والتجاويف والشذوذات تحت السطح.',
  Infrastructure: 'تقييم',
  Assessment: 'البنية التحتية',
  'Assess roadways, bridges and structural elements.':
    'تقييم الطرق والجسور والعناصر الإنشائية.',
  'Applications Across Industries': 'تطبيقات في مختلف القطاعات',
  'Architecture & Engineering': 'العمارة والهندسة',
  Construction: 'الإنشاء',
  'Heritage & Infrastructure': 'التراث والبنية التحتية',
  'Commercial & Real Estate': 'التجاري والعقارات',
  'Oil & Gas': 'النفط والغاز',
  'Industrial Facilities': 'المنشآت الصناعية',
  'Ready to capture reality with precision?':
    'مستعدون لالتقاط الواقع بدقة؟',
  "Let's discuss your project and deliver accurate data you can build on.":
    'لنتحدث عن مشروعكم ونقدم بيانات دقيقة يمكنكم البناء عليها.',

  // Cybersecurity and surveillance
  'Protect Every Entry. Secure Every Network.': 'احمِ كل مدخل. أمّن كل شبكة.',
  'Protect your organisation with enterprise firewalls, CCTV surveillance, access control systems, identity management, and endpoint security from globally trusted manufacturers.':
    'احموا مؤسستكم بجدران حماية للمؤسسات وكاميرات مراقبة وأنظمة تحكم بالدخول وإدارة الهوية وأمن نقاط النهاية من مصنعين موثوقين عالمياً.',
  'Speak to Our Security Team →': 'تحدث مع فريق الأمن لدينا ←',
  Authorised: 'شركاء',
  'security partners': 'أمنيون معتمدون',
  Certified: 'تنفيذ',
  deployment: 'معتمد',
  Local: 'تركيب',
  installation: 'محلي',
  Ongoing: 'صيانة',
  maintenance: 'مستمرة',
  support: 'ودعم',
  'Security That': 'أمن يعمل',
  'Works Together.': 'بتكامل.',
  'Instead of buying CCTV from one company, firewalls from another, antivirus elsewhere, and access control separately, SSS designs integrated security solutions that protect your people, buildings, and digital infrastructure under one trusted partner.':
    'بدلاً من شراء المراقبة من شركة وجدران الحماية من أخرى ومكافحة الفيروسات والتحكم بالدخول كلٌ على حدة، تصمم SSS حلولاً أمنية متكاملة تحمي أفرادكم ومبانيكم وبنيتكم الرقمية تحت مظلة شريك موثوق واحد.',
  'Physical & Digital Security': 'أمن مادي ورقمي',
  'Protect your facilities, users and data.': 'حماية مرافقكم ومستخدميكم وبياناتكم.',
  'Single Point of Contact': 'نقطة اتصال واحدة',
  'One team, one partner, complete accountability.':
    'فريق واحد وشريك واحد ومسؤولية كاملة.',
  'Professional Installation': 'تركيب احترافي',
  'Expert setup with minimal disruption.': 'تهيئة متخصصة بأقل قدر من التعطيل.',
  'Remote Monitoring': 'مراقبة عن بُعد',
  '24/7 monitoring and real-time alerts.': 'مراقبة على مدار الساعة وتنبيهات فورية.',
  'Local Warranty': 'ضمان محلي',
  'Genuine products with local warranty support.':
    'منتجات أصلية بدعم ضمان محلي.',
  'Future-ready Solutions': 'حلول جاهزة للمستقبل',
  'Scalable systems that grow with your business.':
    'أنظمة قابلة للتوسع تنمو مع أعمالكم.',
  'Solutions We Provide': 'الحلول التي نقدمها',
  Firewalls: 'جدران الحماية',
  'Network protection and secure traffic control.':
    'حماية الشبكات والتحكم الآمن بحركة البيانات.',
  'Endpoint Security': 'أمن نقاط النهاية',
  'Protection for every user, device and workload.':
    'حماية لكل مستخدم وجهاز وعبء عمل.',
  'CCTV Surveillance': 'المراقبة بالكاميرات',
  'Intelligent cameras and centralised monitoring.':
    'كاميرات ذكية ومراقبة مركزية.',
  'Access Control': 'التحكم بالدخول',
  'Secure entry using smart credentials and biometrics.':
    'دخول آمن باستخدام بيانات اعتماد ذكية وقياسات حيوية.',
  'Installation & Maintenance': 'التركيب والصيانة',
  'Professional deployment and dependable support.':
    'تنفيذ احترافي ودعم موثوق.',
  'Why Modern Security Matters': 'لماذا يهم الأمن الحديث',
  'Integrated security systems do more than protect. They help your organisation operate smarter and safer.':
    'تتجاوز الأنظمة الأمنية المتكاملة الحماية، فهي تساعد مؤسستكم على العمل بذكاء وأمان أكبر.',
  'Prevent Cyber Threats': 'منع التهديدات السيبرانية',
  'Protect against malware, ransomware and unauthorised access.':
    'الحماية من البرمجيات الخبيثة وبرامج الفدية والوصول غير المصرح.',
  'Monitor Your Facilities': 'مراقبة مرافقكم',
  '24/7 CCTV and intelligent surveillance for complete visibility.':
    'مراقبة ذكية بالكاميرات على مدار الساعة لرؤية شاملة.',
  'Control Building Access': 'التحكم بالدخول إلى المباني',
  'Fingerprint, RFID and biometric authentication for authorised entry.':
    'بصمة وRFID ومصادقة حيوية للدخول المصرح.',
  'Centralise Security': 'مركزة الأمن',
  'Manage users, cameras and networks from one connected ecosystem.':
    'إدارة المستخدمين والكاميرات والشبكات من منظومة مترابطة واحدة.',
  'Integrated Security.': 'أمن متكامل.',
  'One Connected Ecosystem.': 'منظومة واحدة مترابطة.',
  'Our solutions connect your security infrastructure—firewalls, cameras, access control, devices and users—into one unified system. This gives your team a complete view across every site, reduces blind spots, and helps them coordinate faster when an incident needs attention.':
    'تربط حلولنا بنيتكم الأمنية، من جدران الحماية والكاميرات والتحكم بالدخول إلى الأجهزة والمستخدمين، ضمن نظام موحد. يمنح ذلك فريقكم رؤية كاملة عبر جميع المواقع، ويقلل النقاط العمياء، ويساعد على تنسيق الاستجابة بسرعة عند وقوع حادث.',
  'Stronger protection with layered security': 'حماية أقوى عبر طبقات أمنية متعددة',
  'Centralised management for easier control': 'إدارة مركزية لتحكم أسهل',
  'Real-time visibility and alerts': 'رؤية وتنبيهات في الوقت الفعلي',
  'Faster response with coordinated alerts': 'استجابة أسرع بتنبيهات منسقة',
  'Scalable to fit your organisation': 'قابلية توسع تناسب مؤسستكم',
  'Designed, installed and supported by SSS': 'تصميم وتركيب ودعم من SSS',
  'Enterprise firewalls, secure networking, SD-WAN and unified threat protection.':
    'جدران حماية للمؤسسات وشبكات آمنة وSD-WAN وحماية موحدة من التهديدات.',
  'Endpoint, firewall and managed threat response for connected organisations.':
    'أمن نقاط النهاية وجدران الحماية والاستجابة المدارة للتهديدات.',
  'Business endpoint protection, threat intelligence and advanced cyber defence.':
    'حماية نقاط نهاية الأعمال واستخبارات التهديدات ودفاع سيبراني متقدم.',
  'Lightweight endpoint security and centralised protection for business devices.':
    'أمن خفيف لنقاط النهاية وحماية مركزية لأجهزة الأعمال.',
  'Intelligent CCTV, video management and integrated access control systems.':
    'مراقبة ذكية وإدارة فيديو وأنظمة تحكم دخول متكاملة.',
  'Network surveillance, smart video analytics and monitoring infrastructure.':
    'مراقبة شبكية وتحليلات فيديو ذكية وبنية تحتية للرصد.',
  'Biometric access control, smart credentials and workforce management.':
    'تحكم حيوي بالدخول وبيانات اعتماد ذكية وإدارة القوى العاملة.',
  'Protection Doesn’t End After Installation.': 'الحماية لا تنتهي بعد التركيب.',
  'We provide ongoing maintenance and support to keep your systems secure and performing at their best.':
    'نقدم صيانة ودعماً مستمرين للحفاظ على أمان أنظمتكم وأفضل أداء لها.',
  'Firmware updates': 'تحديثات البرامج الثابتة',
  'Firewall policy reviews': 'مراجعة سياسات جدار الحماية',
  'Camera maintenance': 'صيانة الكاميرات',
  'Regular health checks': 'فحوصات دورية للأنظمة',
  'Warranty support': 'دعم الضمان',
  'Remote assistance': 'مساعدة عن بُعد',
  'Need a Security Assessment?': 'هل تحتاجون إلى تقييم أمني؟',
  'Request one now →': 'اطلبوه الآن ←',
  'Industries We Protect': 'القطاعات التي نحميها',
  Engineering: 'الهندسة',
  Healthcare: 'الرعاية الصحية',
  Manufacturing: 'التصنيع',
  'Real Estate': 'العقارات',
  'Ready to secure your organisation?': 'مستعدون لتأمين مؤسستكم؟',
  'Let’s build a security solution tailored to your business.':
    'لنبنِ حلاً أمنياً مصمماً لأعمالكم.',

  // Digital solutions and AI
  'Software Built Around Your Business.': 'برمجيات مصممة حول أعمالكم.',
  'We design and develop secure web applications, internal platforms, AI-powered solutions, and digital products tailored to the way your organisation works.':
    'نصمم ونطور تطبيقات ويب آمنة ومنصات داخلية وحلولاً مدعومة بالذكاء الاصطناعي ومنتجات رقمية مخصصة لطريقة عمل مؤسستكم.',
  'Discuss Your Project': 'ناقش مشروعك معنا',
  'View Our Capabilities →': 'استعرض قدراتنا ←',
  'Custom-built': 'مصممة خصيصاً',
  'for your workflows': 'لمسارات عملكم',
  'AI-powered': 'مدعومة بالذكاء الاصطناعي',
  automation: 'للأتمتة',
  'Secure cloud': 'نشر سحابي',
  deployment: 'آمن',
  'Local development': 'فريق تطوير',
  team: 'محلي',
  'Long-term': 'دعم',
  'Solutions We Build': 'الحلول التي نبنيها',
  "Our capabilities are not limits: every solution is customised around each client's workflows, goals and operational needs.":
    'قدراتنا لا تقتصر على هذه الأمثلة؛ فكل حل نخصصه وفق مسارات عمل العميل وأهدافه واحتياجاته التشغيلية.',
  'Business Dashboards': 'لوحات معلومات الأعمال',
  'Real-time KPIs, reporting, and decision-ready analytics.':
    'مؤشرات أداء وتقارير وتحليلات آنية جاهزة لدعم القرار.',
  'ERP & Internal Platforms': 'أنظمة تخطيط الموارد والمنصات الداخلية',
  'Purpose-built systems aligned with how your teams work.':
    'أنظمة مخصصة تتوافق مع طريقة عمل فرقكم.',
  'AI & Automation Solutions': 'حلول الذكاء الاصطناعي والأتمتة',
  'Assistants and workflows that remove repetitive work.':
    'مساعدون ومسارات عمل تلغي المهام المتكررة.',
  'Mobile Applications': 'تطبيقات الهواتف',
  'Cross-platform applications for teams and customers.':
    'تطبيقات متعددة المنصات للفرق والعملاء.',
  'Web Applications': 'تطبيقات الويب',
  'Secure, scalable platforms built for real operations.':
    'منصات آمنة وقابلة للتوسع مبنية للتشغيل الفعلي.',
  'API & System Integrations': 'تكامل واجهات البرمجة والأنظمة',
  'Connect data, tools, and business-critical services.':
    'ربط البيانات والأدوات والخدمات الحيوية للأعمال.',
  'Why Custom Software Makes a Difference':
    'لماذا تُحدث البرمجيات المخصصة فرقاً',
  'Every business is different. Your workflows, challenges, and goals are unique—and your software should be too. We create digital solutions that streamline operations, connect your systems, and help your team achieve more.':
    'كل عمل مختلف، ومسارات عملكم وتحدياتكم وأهدافكم فريدة، لذلك ينبغي أن تكون برمجياتكم كذلك. نصنع حلولاً رقمية تبسط العمليات وتربط الأنظمة وتساعد فريقكم على تحقيق المزيد.',
  'Built Around You': 'مصممة حول احتياجاتكم',
  'Bespoke solutions tailored to your processes.':
    'حلول مخصصة تتوافق مع عملياتكم.',
  'AI That Solves Real Problems': 'ذكاء اصطناعي يحل مشكلات حقيقية',
  'Practical intelligence that improves efficiency and insight.':
    'ذكاء عملي يحسن الكفاءة ويعمق الرؤية.',
  'Scalable & Future-ready': 'قابلة للتوسع وجاهزة للمستقبل',
  'Stable foundations designed to grow with your business.':
    'أسس مستقرة مصممة للنمو مع أعمالكم.',
  'From Idea to Long-term Growth': 'من الفكرة إلى النمو طويل الأمد',
  'Ongoing improvement and support beyond launch.':
    'تحسين ودعم مستمران بعد الإطلاق.',
  'Technology We Build With': 'التقنيات التي نبني بها',
  'Proven technologies selected around the security, performance, and integration needs of each project.':
    'تقنيات مجرّبة نختارها وفق احتياجات كل مشروع من الأمان والأداء والتكامل.',
  'Responsive web interfaces': 'واجهات ويب متجاوبة',
  'Scalable server-side services': 'خدمات خوادم قابلة للتوسع',
  'Maintainable application code': 'شفرة تطبيقات سهلة الصيانة',
  'Machine learning systems': 'أنظمة تعلم آلي',
  'Secure cloud infrastructure': 'بنية سحابية آمنة',
  'Managed backend services': 'خدمات خلفية مُدارة',
  'Reliable relational data': 'بيانات علائقية موثوقة',
  'Enterprise application services': 'خدمات تطبيقات مؤسسية',
  Understand: 'الفهم',
  'We learn your business, users, and challenges.':
    'نتعرف على أعمالكم ومستخدميكم وتحدياتكم.',
  Prototype: 'النموذج الأولي',
  'We design and validate the right solution.': 'نصمم الحل المناسب ونتحقق منه.',
  Build: 'البناء',
  'We develop with clean, scalable code.': 'نطور بشفرة نظيفة وقابلة للتوسع.',
  Refine: 'التحسين',
  'We test, improve, and perfect the experience.':
    'نختبر التجربة ونحسنها ونصقلها.',
  Launch: 'الإطلاق',
  'We deploy securely and smoothly.': 'ننشر الحل بأمان وسلاسة.',
  Grow: 'النمو',
  'We support, maintain, and evolve your platform.':
    'ندعم منصتكم ونصونها ونطورها.',
  'Education & Training': 'التعليم والتدريب',
  "Let's Build Something That Drives Real Results.":
    'لنبنِ حلاً يحقق نتائج حقيقية.',
  "Share your idea with us and we'll turn it into powerful software that makes an impact.":
    'شاركونا فكرتكم وسنحولها إلى برمجيات قوية تصنع أثراً.',

  // Animated home capability
  'Reality capture. Down to the millimetre.': 'التقاط الواقع. بدقة المليمتر.',
  'Reality capture.': 'التقاط الواقع.',
  'Down to the millimetre.': 'بدقة المليمتر.',
  'As-built documentation': 'توثيق الوضع القائم',
  '— accurate floor plans, sections, and elevations from point cloud data for existing structures with no reliable drawings.':
    '— مخططات أفقية ومقاطع وواجهات دقيقة من بيانات السحب النقطية للمنشآت القائمة التي لا تتوفر لها رسومات موثوقة.',
  'Scan-to-BIM': 'المسح إلى BIM',
  '— we convert point clouds to fully coordinated Revit or Bentley models, ready for design, clash detection, and FM.':
    '— نحول السحب النقطية إلى نماذج ريفيت أو بنتلي منسقة بالكامل وجاهزة للتصميم وكشف التعارضات وإدارة المرافق.',
  'Industrial & infrastructure': 'الصناعة والبنية التحتية',
  '— refineries, MEP systems, and confined spaces scanned safely without disrupting operations.':
    '— مسح آمن للمصافي وأنظمة الميكانيكا والكهرباء والسباكة والأماكن المحصورة دون تعطيل العمليات.',
  '— subsurface utility detection and concrete scanning for safe excavation and renovation.':
    '— كشف مرافق ما تحت السطح ومسح الخرسانة لأعمال حفر وتجديد آمنة.',
  '— accurate plans, sections, and elevations created from point-cloud data.':
    '— مخططات ومقاطع وواجهات دقيقة من بيانات السحب النقطية.',
  '— coordinated Revit or Bentley models for design, clash detection, and FM.':
    '— نماذج Revit أو Bentley منسقة للتصميم وكشف التعارضات وإدارة المرافق.',
  '— safe scanning of refineries, MEP systems, and confined spaces.':
    '— مسح آمن للمصافي وأنظمة MEP والأماكن المحصورة.',
  '— utility detection and concrete scanning for safer excavation and renovation.':
    '— كشف المرافق ومسح الخرسانة لأعمال حفر وتجديد أكثر أماناً.',
  'Learn about Scanning →': 'تعرّف على المسح ←',
  'Ready to work with SSS?': 'مستعدون للعمل مع SSS؟',
};

const originalTextValues = new WeakMap();
const originalAttributeValues = new WeakMap();

const LanguageContext = createContext(null);

const normalise = (value) => value.replace(/\s+/g, ' ').trim();

export function translateValue(value, language) {
  if (!value || !value.trim()) return value;
  if (language !== 'ar') return value;

  const key = normalise(value);
  const translated = arabicTranslations[key];

  let resolved = translated;
  if (!resolved && key.endsWith(' logo')) {
    resolved = `شعار ${key.slice(0, -5)}`;
  }
  if (!resolved) return value;

  const leading = value.match(/^\s*/)?.[0] ?? '';
  const trailing = value.match(/\s*$/)?.[0] ?? '';
  return `${leading}${resolved}${trailing}`;
}

function translateTree(root, language) {
  if (!root) return;

  const elements =
    root.nodeType === 1
      ? [root, ...root.querySelectorAll('*')]
      : [...document.querySelectorAll('body *')];

  elements.forEach((element) => {
    if (element.tagName === 'A' && element.hasAttribute('href')) {
      const currentHref = element.getAttribute('href');
      const localizedHref = localizeInternalHref(currentHref, language);
      if (localizedHref !== currentHref) element.setAttribute('href', localizedHref);
    }

    if (element.closest?.('[data-no-translate]')) return;

    element.childNodes.forEach((node) => {
      if (node.nodeType === 3) {
        if (language === 'en') {
          if (originalTextValues.has(node)) {
            node.nodeValue = originalTextValues.get(node);
            originalTextValues.delete(node);
          }
          return;
        }

        const translated = translateValue(node.nodeValue, language);
        if (translated !== node.nodeValue) {
          if (language === 'ar' && !originalTextValues.has(node)) {
            originalTextValues.set(node, node.nodeValue);
          }
          node.nodeValue = translated;
        }
      }
    });

    TRANSLATABLE_ATTRIBUTES.forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;

      if (language === 'en') {
        const originals = originalAttributeValues.get(element);
        if (originals?.has(attribute)) {
          element.setAttribute(attribute, originals.get(attribute));
          originals.delete(attribute);
          if (originals.size === 0) originalAttributeValues.delete(element);
        }
        return;
      }

      const current = element.getAttribute(attribute);
      const translated = translateValue(current, language);
      if (translated !== current) {
        let originals = originalAttributeValues.get(element);
        if (!originals) {
          originals = new Map();
          originalAttributeValues.set(element, originals);
        }
        if (!originals.has(attribute)) originals.set(attribute, current);
        element.setAttribute(attribute, translated);
      }
    });
  });
}

const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function LanguageProvider({ children, pathname }) {
  const resolvedPathname =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const language =
    getRouteLanguage(resolvedPathname);

  const setLanguage = useCallback((nextLanguage) => {
    if (typeof window === 'undefined' || !['en', 'ar'].includes(nextLanguage)) return;

    window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    const nextLocation = getLocalizedLocation(window.location, nextLanguage);
    const currentLocation = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (nextLocation !== currentLocation) window.location.assign(nextLocation);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  }, [language, setLanguage]);

  const translate = useCallback(
    (value) => {
      const key = normalise(value);
      if (language === 'ar') return arabicTranslations[key] ?? value;
      return value;
    },
    [language],
  );

  useIsomorphicLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    root.dataset.language = language;
    window.localStorage.setItem(STORAGE_KEY, language);
    syncDocumentMetadata(getSiteRoute(window.location.pathname), language);

    translateTree(document.body, language);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'characterData') {
          if (language === 'en') {
            if (originalTextValues.has(mutation.target)) {
              mutation.target.nodeValue = originalTextValues.get(mutation.target);
              originalTextValues.delete(mutation.target);
            }
            return;
          }

          const translated = translateValue(mutation.target.nodeValue, language);
          if (translated !== mutation.target.nodeValue) {
            if (language === 'ar' && !originalTextValues.has(mutation.target)) {
              originalTextValues.set(mutation.target, mutation.target.nodeValue);
            }
            mutation.target.nodeValue = translated;
          }
          return;
        }

        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) translateTree(node, language);
          if (node.nodeType === 3) {
            if (language === 'en') {
              if (originalTextValues.has(node)) {
                node.nodeValue = originalTextValues.get(node);
                originalTextValues.delete(node);
              }
              return;
            }

            const translated = translateValue(node.nodeValue, language);
            if (translated !== node.nodeValue) {
              if (language === 'ar' && !originalTextValues.has(node)) {
                originalTextValues.set(node, node.nodeValue);
              }
              node.nodeValue = translated;
            }
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      characterData: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      isArabic: language === 'ar',
      pathname: resolvedPathname,
      setLanguage,
      toggleLanguage,
      translate,
    }),
    [language, resolvedPathname, setLanguage, toggleLanguage, translate],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

LanguageProvider.propTypes = {
  children: PropTypes.node.isRequired,
  pathname: PropTypes.string,
};

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return context;
}
