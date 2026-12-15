/* ==========================================================================
   LUXORA — Bilingual support: English + Arabic (RTL), persisted in localStorage
   ========================================================================== */

const I18N = {
  en: {
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About Us',
    'nav.contact': 'Contact Us',
    'nav.location': 'Location',
    'nav.bookNow': 'Book Now',

    'hero.title': 'Find Your Perfect Stay — Unwind In Comfort, Anywhere',
    'hero.subtitle': 'Discover Handpicked Stays That Combine Comfort, Style, And Unforgettable Experiences.',

    'about.label': 'About Us',
    'about.experience': 'Years<br>Experience',
    'about.heading': 'Who We Are: Crafting Memorable Stays, One Destination At A Time',
    'about.text1': "At our core, we believe that every journey deserves a place that feels like home. With a passion for quality and personalized experiences, we carefully curate a selection of stays that cater to every traveler's needs — from cozy retreats to luxurious escapes. Our commitment is providing not just a place to stay, but a destination where memories are made.",

    'categories.balcony': 'Balcony',
    'categories.pool': 'Pool',
    'categories.garden': 'Garden',
    'categories.lounge': 'Lounge',

    'services.label': 'Our Services',
    'services.heading': 'Experience Comfort, Convenience, And Care',
    'services.wifi': 'Wi-Fi',
    'services.wifiDesc': 'High-speed wireless internet in every room and public space.',
    'services.parking': 'Parking',
    'services.parkingDesc': 'Secure, attended parking available around the clock.',
    'services.housekeeping': 'Housekeeping',
    'services.housekeepingDesc': 'Daily refresh of your suite with premium linens.',
    'services.laundry': 'Laundry',
    'services.laundryDesc': 'Same-day laundry and pressing, handled with care.',
    'services.lounge': 'Lounge',
    'services.loungeDesc': "An elegant residents' lounge for work or unwinding.",
    'services.security': 'Security',
    'services.securityDesc': 'Discreet 24/7 security for complete peace of mind.',
    'services.spa': 'Spa',
    'services.spaDesc': 'Signature treatments, saunas, and quiet relaxation rooms.',
    'services.dining': 'Dining',
    'services.diningDesc': 'Fine restaurants and bars with seasonal local flavors.',
    'services.gym': 'Gym',
    'services.gymDesc': 'Fully equipped fitness studios, open day and night.',
    'services.concierge': 'Concierge',
    'services.conciergeDesc': 'Personal concierge for tours, tables, and transfers.',
    'services.breakfast': 'Breakfast',
    'services.breakfastDesc': 'A generous breakfast, served fresh every morning.',
    'services.shuttle': 'Shuttle',
    'services.shuttleDesc': 'Complimentary shuttle to the airport and city center.',

    'why.label': 'Why Choose Us',
    'why.heading': 'Unmatched Quality, Trust, And Service',
    'why.q1': 'What amenities are included?',
    'why.a1': "Every stay includes Wi-Fi, housekeeping, concierge service, and access to the pool, gym, and lounge. Additional amenities such as spa treatments and airport shuttles vary by property and are listed on each hotel's page.",
    'why.q2': 'Is breakfast included?',
    'why.a2': 'Most of our properties offer a freshly prepared breakfast, either included in the rate or available as an add-on. The details for each room are shown clearly before you confirm your booking.',
    'why.q3': 'Are pets allowed?',
    'why.a3': 'Selected hotels and villas welcome small pets. Each property page indicates its pet policy, and our concierge team can help you find the perfect pet-friendly stay.',
    'why.q4': 'How can I book?',
    'why.a4': 'Simply visit our website or mobile app, choose your dates, select your stay, and complete the reservation process.',

    'testimonials.heading': 'What Our Clients Say',
    'testimonials.meta1': 'Local Guide · 27 reviews',
    'testimonials.meta2': 'Local Guide · 34 reviews',
    'testimonials.meta3': 'Local Guide · 18 reviews',
    'testimonials.meta4': 'Local Guide · 42 reviews',
    'testimonials.age1': '5 months ago',
    'testimonials.age2': '2 weeks ago',
    'testimonials.age3': '1 month ago',
    'testimonials.age4': '3 months ago',
    'testimonials.s1': 'The service was impeccable, the amenities were top-notch, and the room was incredibly comfortable.',
    'testimonials.s2': 'The attention to detail in the room and the welcoming atmosphere made my stay memorable.',
    'testimonials.s3': 'The garden villa was even lovelier than the photos. Quiet mornings by the pool became the highlight of our entire journey.',
    'testimonials.s4': 'Booking took minutes and everything matched the description exactly. LUXORA is now my first stop for every business trip.',
    'testimonials.note': 'These reviews are fictional demonstrations, not verified guest testimonials.',

    'featured.label': 'Service Areas',
    'featured.heading': 'Explore Our Extensive Service Offerings',
    'featured.text': 'Explore our range of services crafted to enhance your stay, from daily housekeeping to luxurious amenities — we cater to your every need, ensuring comfort and convenience with every visit.',
    'featured.link': 'Find Your Location',

    'cta.text': 'Discover your ideal getaway effortlessly: browse our curated stays and enjoy exceptional comfort and convenience.',
    'cta.button': 'Contact Us Today To Book Your Premium Stay',

    'footer.locations': 'Locations',
    'footer.privacy': 'Privacy policy',
    'footer.contactInfo': 'Contact Info',
    'footer.address': 'Japan, Chuo-dori',
    'footer.copyright': '© 2024 LUXORA — Premium stays website template. All Rights Reserved.',

    'explore.title': 'Explore Stays',
    'explore.subtitle': 'Search our collection of luxury hotels, resorts, and villas — all demo properties with sample prices.',
    'explore.filters': 'Filters',
    'explore.searchLabel': 'Search',
    'explore.searchPlaceholder': 'Hotel name or destination...',
    'explore.priceLabel': 'Price Range / Night',
    'explore.ratingLabel': 'Minimum Rating',
    'explore.anyRating': 'Any rating',
    'explore.typeLabel': 'Property Type',
    'explore.clear': 'Clear Filters',
    'explore.staysFound': 'stays found',
    'explore.sortBy': 'Sort by',
    'explore.sortRecommended': 'Recommended',
    'explore.sortPriceAsc': 'Price: Low to High',
    'explore.sortPriceDesc': 'Price: High to Low',
    'explore.sortRating': 'Rating: High to Low',
    'explore.sortName': 'Name: A to Z',
    'explore.perNight': 'night',
    'explore.viewDetails': 'View Details',
    'explore.noResultsTitle': 'No stays match your filters',
    'explore.noResultsText': 'Try widening your price range or clearing a few filters.',

    'property.amenities': 'Amenities',
    'property.rooms': 'Available Rooms',
    'property.bookNow': 'Book Now',

    'booking.title': 'Complete Your Booking',
    'booking.subtitle': 'This is a front-end demonstration — no real reservation is made or payment processed.',
    'booking.guestDetails': 'Guest Details',
    'booking.checkIn': 'Check-in Date',
    'booking.checkOut': 'Check-out Date',
    'booking.guests': 'Number of Guests',
    'booking.selectedRoom': 'Selected Room',
    'booking.fullName': 'Full Name',
    'booking.namePlaceholder': 'e.g. Sara Ahmed',
    'booking.email': 'Email',
    'booking.phone': 'Phone Number',
    'booking.requests': 'Special Requests (optional)',
    'booking.requestsPlaceholder': 'Late check-in, dietary needs, celebration setup...',
    'booking.errCheckIn': 'Please choose a valid check-in date (today or later).',
    'booking.errCheckOut': 'Check-out must be at least one night after check-in.',
    'booking.errName': 'Please enter your full name (at least 3 characters).',
    'booking.errEmail': 'Please enter a valid email address.',
    'booking.errPhone': 'Please enter a valid phone number (at least 7 digits).',
    'booking.room': 'Room',
    'booking.pricePerNight': 'Price per night',
    'booking.nights': 'Nights',
    'booking.guestsShort': 'Guests',
    'booking.total': 'Total',
    'booking.confirm': 'Confirm Booking',
    'booking.demoNote': 'Demo booking — prices are sample data only. Your booking is saved locally in this browser.',
    'booking.confirmedTitle': 'Booking Confirmed!',
    'booking.refLabel': 'Demo reference:',
    'booking.confirmedNote': 'This is a simulated booking for an academic project. No real reservation has been made and no payment was processed.',
    'booking.exploreMore': 'Explore More Stays',
    'booking.close': 'Close',

    'home.loadError': 'Could not load stays from the server. Make sure the backend is running (npm run dev) and refresh the page.',

    'explore.loading': 'Loading stays…',
    'explore.featureFilter': 'Showing stays matching category',
    'explore.loadError': 'Could not load stays',
    'explore.loadErrorText': 'The server is not responding. Start the backend with npm run dev, then refresh this page.',

    'property.loadError': 'Hotel not found',
    'property.loadErrorText': 'This hotel does not exist or the server is unavailable.',
    'property.errorButton': 'Browse Stays',

    'booking.loadError': 'Could not load the selected hotel',
    'booking.loadErrorText': 'The hotel does not exist or the server is unavailable. Pick a stay from the explore page.',
    'booking.submitError': 'Booking failed',

    'manage.title': 'Manage LUXORA',
    'manage.subtitle': 'Internal admin panel — hotels and bookings (accessed directly via manage.html)',
    'manage.hotels': 'Hotels',
    'manage.bookings': 'Bookings',
    'manage.addHotel': 'Add Hotel',
    'manage.editHotel': 'Edit Hotel',
    'manage.form.name': 'Name',
    'manage.form.location': 'Location',
    'manage.form.category': 'Category',
    'manage.form.price': 'Price per night ($)',
    'manage.form.rating': 'Rating (0–5)',
    'manage.form.reviews': 'Reviews count',
    'manage.form.description': 'Description',
    'manage.form.amenities': 'Amenities (comma separated)',
    'manage.form.images': 'Images (comma separated paths)',
    'manage.form.save': 'Save Hotel',
    'manage.form.cancel': 'Cancel',
    'manage.table.name': 'Name',
    'manage.table.location': 'Location',
    'manage.table.category': 'Category',
    'manage.table.price': 'Price',
    'manage.table.rating': 'Rating',
    'manage.table.rooms': 'Rooms',
    'manage.table.actions': 'Actions',
    'manage.table.edit': 'Edit',
    'manage.table.delete': 'Delete',
    'manage.book.ref': 'Reference',
    'manage.book.guest': 'Guest',
    'manage.book.hotel': 'Hotel',
    'manage.book.room': 'Room',
    'manage.book.checkIn': 'Check-in',
    'manage.book.checkOut': 'Check-out',
    'manage.book.guests': 'Guests',
    'manage.book.total': 'Total',
    'manage.book.status': 'Status',
    'manage.confirmDelete': 'Delete this hotel? This cannot be undone.',
    'manage.loading': 'Loading…',
    'manage.noBookings': 'No bookings yet. Bookings submitted from the booking page appear here.',
    'manage.msg.created': 'Hotel created successfully.',
    'manage.msg.updated': 'Hotel updated successfully.',
    'manage.msg.deleted': 'Hotel deleted.',
    'manage.msg.error': 'Operation failed: ',
    'manage.refresh': 'Refresh'
  },

  ar: {
    'nav.home': 'الرئيسية',
    'nav.services': 'الخدمات',
    'nav.about': 'من نحن',
    'nav.contact': 'اتصل بنا',
    'nav.location': 'الموقع',
    'nav.bookNow': 'احجز الآن',

    'hero.title': 'اكتشف إقامتك المثالية — استرح في رفاهية، في أي مكان',
    'hero.subtitle': 'اكتشف إقامات منتقاة بعناية تجمع بين الراحة والأناقة وتجارب لا تُنسى.',

    'about.label': 'من نحن',
    'about.experience': 'عامًا<br>من الخبرة',
    'about.heading': 'من نحن: نصنع إقامات لا تُنسى، وجهة تلو الأخرى',
    'about.text1': 'في جوهرنا، نؤمن بأن كل رحلة تستحق مكانًا يشعر فيها الضيف أنه في بيته. وبشغف بالجودة والتجارب الشخصية، ننتقي بعناية مجموعة من الإقامات التي تلبي احتياجات كل مسافر — من المنتجعات الدافئة إلى الهروب الفاخر. التزامنا هو توفير ليس مجرد مكان للإقامة، بل وجهة تُصنع فيها الذكريات.',

    'categories.balcony': 'شرفة',
    'categories.pool': 'حمام سباحة',
    'categories.garden': 'حديقة',
    'categories.lounge': 'استراحة',

    'services.label': 'خدماتنا',
    'services.heading': 'راحة ورفاهية وخدمة في كل التفاصيل',
    'services.wifi': 'واي فاي',
    'services.wifiDesc': 'إنترنت لاسلكي عالي السرعة في كل غرفة والمساحات العامة.',
    'services.parking': 'مواقف سيارات',
    'services.parkingDesc': 'مواقف آمنة ومأهولة متاحة على مدار الساعة.',
    'services.housekeeping': 'خدمة الغرف',
    'services.housekeepingDesc': 'تحديث يومي لجناحك بأفخم المستلزمات.',
    'services.laundry': 'الغسيل',
    'services.laundryDesc': 'غسيل وكوي في نفس اليوم، بعناية فائقة.',
    'services.lounge': 'الاستراحة',
    'services.loungeDesc': 'استراحة أنيقة للنزلاء للعمل أو الاسترخاء.',
    'services.security': 'الأمن',
    'services.securityDesc': 'أمن خفي على مدار الساعة لراحة بالكاملة.',
    'services.spa': 'منتجع صحي',
    'services.spaDesc': 'علاجات مميزة وساونا وغرف استرخاء هادئة.',
    'services.dining': 'المطاعم',
    'services.diningDesc': 'مطاعم وبارات فاخرة بنكهات محلية موسمية.',
    'services.gym': 'صالة رياضية',
    'services.gymDesc': 'استوديوهات لياقة مجهزة بالكامل، مفتوحة يومًا وليلًا.',
    'services.concierge': 'الكونسيرج',
    'services.conciergeDesc': 'خدمة كونسيرج شخصية للجولات والمطاعم والتنقلات.',
    'services.breakfast': 'الإفطار',
    'services.breakfastDesc': 'إفطار شهي يُقدَّم طازجًا كل صباح.',
    'services.shuttle': 'نقل مكوكي',
    'services.shuttleDesc': 'نقل مجاني إلى المطار ووسط المدينة.',

    'why.label': 'لماذا تختارنا',
    'why.heading': 'جودة وثقة وخدمة بلا أي تنازلات',
    'why.q1': 'ما المرافق المشمولة؟',
    'why.a1': 'تشمل كل إقامة واي فاي وخدمة غرف وخدمة كونسيرج، وصولًا إلى المسبح والصالة الرياضية والاستراحة. وتختلف مرافق إضافية مثل العلاجات الصحية والنقل من المطار حسب العقار، وهي مذكورة في صفحة كل فندق.',
    'why.q2': 'هل الإفطار مشمول؟',
    'why.a2': 'معظم عقاراتنا تقدم إفطارًا طازجًا، إما مشمولًا في السعر أو متاحًا كإضافة. تفاصيل كل غرفة موضحة بوضوح قبل تأكيد الحجز.',
    'why.q3': 'هل يُسمح بالحيوانات الأليفة؟',
    'why.a3': 'تستقبل بعض الفنادق والفلل الحيوانات الأليفة الصغيرة. توضح صفحة كل عقار سياسته، ويمكن لفريق الكونسيرج مساعدتك في إيجاد إقامة مثالية لرفيقك.',
    'why.q4': 'كيف يمكنني الحجز؟',
    'why.a4': 'ما عليك سوى زيارة موقعنا الإلكتروني أو تطبيق الهاتف، واختيار تواريخ إقامتك، ثم تحديد الإقامة المطلوبة وإكمال عملية الحجز.',

    'testimonials.heading': 'ماذا يقول عملاؤنا',
    'testimonials.meta1': 'مرشد محلي · 27 مراجعة',
    'testimonials.meta2': 'مرشد محلي · 34 مراجعة',
    'testimonials.meta3': 'مرشد محلي · 18 مراجعة',
    'testimonials.meta4': 'مرشد محلي · 42 مراجعة',
    'testimonials.age1': 'قبل 5 أشهر',
    'testimonials.age2': 'قبل أسبوعين',
    'testimonials.age3': 'قبل شهر',
    'testimonials.age4': 'قبل 3 أشهر',
    'testimonials.s1': 'كانت الخدمة لا تشوبها شائبة، والمرافق رفيعة المستوى، والغرفة مريحة بشكل لا يُصدق.',
    'testimonials.s2': 'العناية بالتفاصيل في الغرفة والأجواء الترحيبية جعلت إقامتي لا تُنسى.',
    'testimonials.s3': 'كانت فيلا الحديقة أجمل من الصور. أصبحت صباحات هادئة بجانب المسبح أفضل لحظات رحلتنا كلها.',
    'testimonials.s4': 'استغرق الحجز دقائق وكل شيء طابق الوصف تمامًا. لوكورا أصبحت وجهتي الأولى في كل رحلة عمل.',
    'testimonials.note': 'هذه المراجعات هي عروض تجريبية خيالية، وليست شهادات ضيوف موثقة.',

    'featured.label': 'مناطق الخدمة',
    'featured.heading': 'اكتشف مجموعة واسعة من الخدمات',
    'featured.text': 'استكشف مجموعة خدماتنا المصممة لتجعل إقامتك أفضل — من التنظيف اليومي إلى المرافق الفاخرة، نلبي كل احتياجاتك ونضمن الراحة والسهولة مع كل زيارة.',
    'featured.link': 'اعثر على موقعك',

    'cta.text': 'اكتشف رحلتك المثالية بسهولة: تصفح إقاماتنا المنتقاة واستمتع براحة وخدمة استثنائيتين.',
    'cta.button': 'تواصل معنا اليوم لحجز إقامتك الفاخرة',

    'footer.locations': 'المواقع',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.contactInfo': 'معلومات التواصل',
    'footer.address': 'اليابان، شاوري-دوري',
    'footer.copyright': '© 2024 لوكورا — قالب موقع إقامات فاخرة. جميع الحقوق محفوظة.',

    'explore.title': 'استكشف الإقامات',
    'explore.subtitle': 'ابحث في مجموعتنا من الفنادق والمنتجعات والفلل الفاخرة — جميعها عقارات تجريبية بأسعار افتراضية.',
    'explore.filters': 'التصفية',
    'explore.searchLabel': 'البحث',
    'explore.searchPlaceholder': 'اسم الفندق أو الوجهة...',
    'explore.priceLabel': 'نطاق السعر / الليلة',
    'explore.ratingLabel': 'أقل تقييم',
    'explore.anyRating': 'أي تقييم',
    'explore.typeLabel': 'نوع العقار',
    'explore.clear': 'مسح عوامل التصفية',
    'explore.staysFound': 'إقامة موجودة',
    'explore.sortBy': 'ترتيب حسب',
    'explore.sortRecommended': 'موصى به',
    'explore.sortPriceAsc': 'السعر: من الأقل للأعلى',
    'explore.sortPriceDesc': 'السعر: من الأعلى للأقل',
    'explore.sortRating': 'التقييم: من الأعلى للأقل',
    'explore.sortName': 'الاسم: أ إلى ي',
    'explore.perNight': 'الليلة',
    'explore.viewDetails': 'عرض التفاصيل',
    'explore.noResultsTitle': 'لا توجد إقامات مطابقة للتصفية',
    'explore.noResultsText': 'جرّب توسيع نطاق السعر أو مسح بعض عوامل التصفية.',

    'property.amenities': 'المرافق',
    'property.rooms': 'الغرف المتاحة',
    'property.bookNow': 'احجز الآن',

    'booking.title': 'أكمل حجزك',
    'booking.subtitle': 'هذا عرض توضيبي للواجهة الأمامية — لا يتم إجراء حجز حقيقي ولا معالجة أي دفعة.',
    'booking.guestDetails': 'بيانات الضيف',
    'booking.checkIn': 'تاريخ الوصول',
    'booking.checkOut': 'تاريخ المغادرة',
    'booking.guests': 'عدد الضيوف',
    'booking.selectedRoom': 'الغرفة المختارة',
    'booking.fullName': 'الاسم الكامل',
    'booking.namePlaceholder': 'مثال: سارة أحمد',
    'booking.email': 'البريد الإلكتروني',
    'booking.phone': 'رقم الهاتف',
    'booking.requests': 'طلبات خاصة (اختياري)',
    'booking.requestsPlaceholder': 'وصول متأخر، احتياجات غذائية، تجهيزات احتفالية...',
    'booking.errCheckIn': 'يرجى اختيار تاريخ وصول صحيح (اليوم أو بعده).',
    'booking.errCheckOut': 'يجب أن تكون المغادرة بعد الوصول بليلة واحدة على الأقل.',
    'booking.errName': 'يرجى إدخال اسمك الكامل (3 أحرف على الأقل).',
    'booking.errEmail': 'يرجى إدخال بريد إلكتروني صحيح.',
    'booking.errPhone': 'يرجى إدخال رقم هاتف صحيح (7 أرقام على الأقل).',
    'booking.room': 'الغرفة',
    'booking.pricePerNight': 'السعر لكل ليلة',
    'booking.nights': 'الليالي',
    'booking.guestsShort': 'الضيوف',
    'booking.total': 'الإجمالي',
    'booking.confirm': 'تأكيد الحجز',
    'booking.demoNote': 'حجز تجريبي — الأسعار بيانات افتراضية فقط. يُحفظ حجزك محليًا في هذا المتصفح.',
    'booking.confirmedTitle': 'تم تأكيد الحجز!',
    'booking.refLabel': 'مرجع تجريبي:',
    'booking.confirmedNote': 'هذا حجز محاكى لمشروع أكاديمي. لم يتم إجراء أي حجز حقيقي ولم تتم معالجة أي دفعة.',
    'booking.exploreMore': 'استكشف المزيد',
    'booking.close': 'إغلاق',

    'home.loadError': 'تعذّر تحميل الإقامات من الخادم. تأكد من تشغيل الخادم الخلفي (npm run dev) ثم حدّث الصفحة.',

    'explore.loading': 'جارٍ تحميل الإقامات…',
    'explore.featureFilter': 'إقامات مطابقة للفئة',
    'explore.loadError': 'تعذّر تحميل الإقامات',
    'explore.loadErrorText': 'الخادم لا يستجيب. شغّل الخادم الخلفي باستخدام npm run dev ثم حدّث هذه الصفحة.',

    'property.loadError': 'الفندق غير موجود',
    'property.loadErrorText': 'هذا الفندق غير موجود أو الخادم غير متاح.',
    'property.errorButton': 'تصفح الإقامات',

    'booking.loadError': 'تعذّر تحميل الفندق المختار',
    'booking.loadErrorText': 'الفندق غير موجود أو الخادم غير متاح. اختر إقامة من صفحة الاستكشاف.',
    'booking.submitError': 'فشل الحجز',

    'manage.title': 'إدارة لوكورا',
    'manage.subtitle': 'لوحة تحكم داخلية — الفنادق والحجوزات (الوصول المباشر عبر manage.html)',
    'manage.hotels': 'الفنادق',
    'manage.bookings': 'الحجوزات',
    'manage.addHotel': 'إضافة فندق',
    'manage.editHotel': 'تعديل الفندق',
    'manage.form.name': 'الاسم',
    'manage.form.location': 'الموقع',
    'manage.form.category': 'الفئة',
    'manage.form.price': 'السعر لكل ليلة ($)',
    'manage.form.rating': 'التقييم (0–5)',
    'manage.form.reviews': 'عدد المراجعات',
    'manage.form.description': 'الوصف',
    'manage.form.amenities': 'المرافق (مفصولة بفواصل)',
    'manage.form.images': 'الصور (مسارات مفصولة بفواصل)',
    'manage.form.save': 'حفظ الفندق',
    'manage.form.cancel': 'إلغاء',
    'manage.table.name': 'الاسم',
    'manage.table.location': 'الموقع',
    'manage.table.category': 'الفئة',
    'manage.table.price': 'السعر',
    'manage.table.rating': 'التقييم',
    'manage.table.rooms': 'الغرف',
    'manage.table.actions': 'الإجراءات',
    'manage.table.edit': 'تعديل',
    'manage.table.delete': 'حذف',
    'manage.book.ref': 'المرجع',
    'manage.book.guest': 'الضيف',
    'manage.book.hotel': 'الفندق',
    'manage.book.room': 'الغرفة',
    'manage.book.checkIn': 'الوصول',
    'manage.book.checkOut': 'المغادرة',
    'manage.book.guests': 'الضيوف',
    'manage.book.total': 'الإجمالي',
    'manage.book.status': 'الحالة',
    'manage.confirmDelete': 'حذف هذا الفندق؟ لا يمكن التراجع عن هذا الإجراء.',
    'manage.loading': 'جارٍ التحميل…',
    'manage.noBookings': 'لا توجد حجوزات بعد. تظهر هنا الحجوزات المرسلة من صفحة الحجز.',
    'manage.msg.created': 'تم إنشاء الفندق بنجاح.',
    'manage.msg.updated': 'تم تحديث الفندق بنجاح.',
    'manage.msg.deleted': 'تم حذف الفندق.',
    'manage.msg.error': 'فشلت العملية: ',
    'manage.refresh': 'تحديث'
  }
};

/* ---- Shared helpers ---- */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/* ---- API base resolution ----
   When the site is served by the Express backend, same-origin paths work.
   When the frontend is opened directly (file://) or from another static
   server, fall back to the backend's default address. */
const API_BASE_READY = (function () {
  return fetch('/api/health')
    .then(function (res) { return res.ok ? '' : 'http://localhost:3000'; })
    .catch(function () { return 'http://localhost:3000'; });
})();

function fetchFromApi(path, options) {
  return API_BASE_READY.then(function (base) {
    return fetch(base + path, options);
  });
}

/* ---- Apply language ---- */

function applyLanguage() {
  const lang = document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
  const dict = I18N[lang];

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });

  const langLabel = document.getElementById('langToggleLabel');
  if (langLabel) langLabel.textContent = lang === 'ar' ? 'EN' : 'AR';
}

(function () {
  'use strict';

  const KEY = 'luxora-lang';
  const root = document.documentElement;

  function currentLang() {
    return root.getAttribute('lang') === 'ar' ? 'ar' : 'en';
  }

  function apply(lang) {
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode */ }
    applyLanguage();
  }

  applyLanguage();

  const toggle = document.getElementById('langToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      apply(currentLang() === 'en' ? 'ar' : 'en');
    });
  }

  window.addEventListener('storage', function (e) {
    if (e.key === KEY && e.newValue) apply(e.newValue);
  });
})();
