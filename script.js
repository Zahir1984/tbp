//script.js // জাভাস্ক্রিপ্ট ফাইলের পরিচিতি
// আপনার Google Apps Script Web App-এর Deploy URL // ওয়েব অ্যাপ এন্ডপয়েন্ট সংজ্ঞা
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx_agTiRf8CUc4baby9XPyN-FJ1-ORvl4hSvW6hYPjJVmuHtLQmwkEBuX-Uivs_6T9Btw/exec"; // অর্ডার পাঠানোর URL

// বর্তমান ভাষা ডিফল্টভাবে ইংরেজি ('en') সেট করা হলো // ভাষার স্টেট ভেরিয়েবল
let currentLang = 'en'; // ডিফল্ট ভাষা ইংরেজি

// বর্তমান নির্বাচিত ক্যাটাগরি ডিফল্টভাবে 'all' রাখা হলো // ক্যাটাগরি ফিল্টার স্টেট
let currentCategory = 'all'; // ডিফল্ট ক্যাটাগরি সবগুলো

// শপিং কার্টে যোগ করা পণ্যগুলো রাখার জন্য একটি খালি অ্যারে // কার্ট ডেটা অ্যারে
let cart = []; // শুরুতে কার্ট খালি

// Buy Now থেকে সরাসরি চেকআউটের জন্য নির্বাচিত পণ্য রাখার ভেরিয়েবল // সিঙ্গেল আইটেম চেকআউট স্টেট
let directCheckoutItem = null; // ডিফল্টে কোনো সরাসরি পণ্য নেই

// একসাথে একাধিক ফর্ম সাবমিট হওয়া ঠেকানোর লক ফ্ল্যাগ // ডাবল-ক্লিক প্রতিরোধ
let isSubmittingOrder = false; // সাবমিট চালু কি না তা বোঝায়

// ইংরেজি এবং বাংলা উভয় ভাষার টেক্সট অনুবাদ রাখার অবজেক্ট (সব মূল্য টাকায়: ৳ / BDT) // অনুবাদ ডিকশনারি শুরু
const translations = { // অনুবাদ অবজেক্ট
    en: { // ইংরেজি টেক্সটগুলো এখানে
        logoHtml: 'Talukder <span>Business Point</span>', // লোগোর HTML
        searchPlaceholder: "Search products...", // সার্চ ইনপুটের প্লেসহোল্ডার
        cartLabel: "Cart", // কার্ট বাটনের লেবেল
        heroTitle: "All Products at Your Fingertips", //Best Products for Your Business হিরো শিরোনাম
        heroSubtitle: "Quality electronics, office supplies, and more at wholesale prices.", // হিরো সাবটাইটেল
        catAll: "All", // সব ক্যাটাগরি
        catElectronics: "Electronics", // ইলেকট্রনিক্স ক্যাটাগরি
        catOffice: "Office Supplies", // অফিস সামগ্রী ক্যাটাগরি
        catFashion: "Fashion", // ফ্যাশন ক্যাটাগরি
        buyNow: "Buy Now", // এখনই কিনুন বাটন
        addToCart: "Add to Cart", // কার্টে যোগ বাটন
        cartDrawerTitle: "Your Cart", // কার্ট ড্রয়ারের শিরোনাম
        totalLabel: "Total:", // মোট লেবেল
        checkoutBtn: "Confirm Order", // চেকআউট বাটন
        emptyCart: "Your cart is empty!", // খালি কার্টের বার্তা
        orderConfirmedPrefix: "Order submitted", // অর্ডার সফল বার্তার শুরু
        orderEmailsSent: "Order submitted successfully!", // অর্ডার সফলভাবে পাঠানোর বার্তা
        orderFailed: "Could not send order. Please check your connection or Web App URL and retry.", // ব্যর্থতার বার্তা
        sendingOrder: "Sending...", // পাঠানোর সময় বাটনের টেক্সট
        currency: "BDT ", // ইংরেজি মুদ্রা
        footerDesc: "A business products marketplace.", // ফুটার বিবরণ
        footerLinksTitle: "Useful Links", // ফুটার লিংক শিরোনাম
        linkHome: "Home", // হোম লিংক
        linkAllProducts: "All Products", // সব পণ্য লিংক
        linkAbout: "About", // পরিচিতি লিংক
        footerCatTitle: "Categories", // ফুটার ক্যাটাগরি শিরোনাম
        footerContactTitle: "Contact Us", // যোগাযোগ শিরোনাম
        contactLocation: "Dhaka, Bangladesh", // ঠিকানা
        footerCopyright: "© Talukder Business Point. All rights reserved.", // কপিরাইট
        checkoutModalTitle: "Delivery Details", // চেকআউট মডাল শিরোনাম
        checkoutSummaryPrefix: "Items:", // সামারি প্রিফিক্স
        labelCustomerName: "Full Name", // নাম লেবেল
        placeholderName: "e.g. Rahim Uddin", // নাম প্লেসহোল্ডার
        labelCustomerPhone: "Phone Number", // ফোন লেবেল
        placeholderPhone: "e.g. 017XXXXXXXX", // ফোন প্লেসহোল্ডার
        labelCustomerEmail: "Email Address", // ইমেইল লেবেল
        placeholderEmail: "e.g. customer@example.com", // ইমেইল প্লেসহোল্ডার
        labelCustomerAddress: "Delivery Address", // ঠিকানা লেবেল
        placeholderAddress: "House, Road, Area, City", // ঠিকানা প্লেসহোল্ডার
        submitOrderBtn: "Send Order" // সাবমিট বাটনের টেক্সট
    }, // ইংরেজি অবজেক্ট শেষ
    bn: { // বাংলা টেক্সটগুলো এখানে
        logoHtml: 'তালুকদার <span>বিজনেস পয়েন্ট</span>', // বাংলা লোগো HTML
        searchPlaceholder: "পণ্য খুঁজুন...", // বাংলা সার্চ প্লেসহোল্ডার
        cartLabel: "কার্ট", // বাংলা কার্ট লেবেল
        heroTitle: "সকল পণ্য আপনার হাতের মুঠোয়", // বাংলা হিরো শিরোনাম
        heroSubtitle: "পাইকারি দামে মানসম্মত ইলেকট্রনিক্স, অফিস সামগ্রী এবং আরও অনেক কিছু।", // বাংলা হিরো সাবটাইটেল
        catAll: "সবগুলো", // বাংলা সব ক্যাটাগরি
        catElectronics: "ইলেকট্রনিক্স", // বাংলা ইলেকট্রনিক্স
        catOffice: "অফিস সামগ্রী", // বাংলা অফিস সামগ্রী
        catFashion: "ফ্যাশন", // বাংলা ফ্যাশন
        buyNow: "এখনই কিনুন", // বাংলা Buy Now
        addToCart: "কার্টে যোগ করুন", // বাংলা Add to Cart
        cartDrawerTitle: "আপনার কার্ট", // বাংলা কার্ট শিরোনাম
        totalLabel: "মোট:", // বাংলা মোট লেবেল
        checkoutBtn: "অর্ডার কনফার্ম করুন", // বাংলা চেকআউট বাটন
        emptyCart: "আপনার কার্টটি খালি!", // বাংলা খালি কার্ট বার্তা
        orderConfirmedPrefix: "অর্ডার পাঠানো হয়েছে", // বাংলা অর্ডার সফল বার্তার শুরু
        orderEmailsSent: "আপনার অর্ডার সফলভাবে পাঠানো হয়েছে!", // বাংলা সফলতার বার্তা
        orderFailed: "অর্ডার পাঠানো যায়নি। ইন্টারনেট বা Web App URL যাচাই করে আবার চেষ্টা করুন।", // বাংলা ব্যর্থতা বার্তা
        sendingOrder: "পাঠানো হচ্ছে...", // বাংলা পাঠানোর টেক্সট
        currency: "৳", // বাংলা মুদ্রা
        footerDesc: "ব্যবসায়িক পণ্যের অনলাইন মার্কেটপ্লেস।", // বাংলা ফুটার বিবরণ
        footerLinksTitle: "প্রয়োজনীয় লিংক", // বাংলা লিংক শিরোনাম
        linkHome: "হোম", // বাংলা হোম
        linkAllProducts: "সব পণ্য", // বাংলা সব পণ্য
        linkAbout: "পরিচিতি", // বাংলা পরিচিতি
        footerCatTitle: "ক্যাটাগরি", // বাংলা ক্যাটাগরি শিরোনাম
        footerContactTitle: "যোগাযোগ", // যোগাযোগ শিরোনাম
        contactLocation: "ঢাকা, বাংলাদেশ", // বাংলা ঠিকানা
        footerCopyright: "© তালুকদার বিজনেস পয়েন্ট। সর্বস্বত্ব সংরক্ষিত।", // বাংলা কপিরাইট
        checkoutModalTitle: "ডেলিভারির তথ্য", // চেকআউট শিরোনাম
        checkoutSummaryPrefix: "মোট আইটেম:", // সামারি প্রিফিক্স
        labelCustomerName: "আপনার নাম", // নাম লেবেল
        placeholderName: "যেমন: রহিম উদ্দিন", // নাম প্লেসহোল্ডার
        labelCustomerPhone: "ফোন নম্বর", // ফোন লেবেল
        placeholderPhone: "যেমন: 017XXXXXXXX", // ফোন প্লেসহোল্ডার
        labelCustomerEmail: "ইমেইল ঠিকানা", // ইমেইল লেবেল
        placeholderEmail: "যেমন: customer@example.com", // ইমেইল প্লেসহোল্ডার
        labelCustomerAddress: "ডেলিভারি ঠিকানা", // ঠিকানা লেবেল
        placeholderAddress: "বাড়ি, রোড, এলাকা, শহর", // ঠিকানা প্লেসহোল্ডার
        submitOrderBtn: "অর্ডার পাঠান" // সাবমিট বাটন
    } // বাংলা অবজেক্ট শেষ
}; // অনুবাদ অবজেক্ট শেষ

// ওয়েবসাইটে দেখানোর জন্য পণ্যের তালিকা (মূল্য শুধু টাকায়: price) // প্রোডাক্ট ক্যাটালগ শুরু
const products = [ // পণ্যের অ্যারে
    { // ১ম পণ্য
        id: 1, // ইউনিক আইডি
        nameEn: "Wireless Barcode Scanner", // ইংরেজি নাম
        nameBn: "ওয়্যারলেস বারকোড স্ক্যানার", // বাংলা নাম
        category: "electronics", // ক্যাটাগরি
        price: 3500, // মূল্য (BDT)
        image: "images/Wireless%20Barcode%20Scanner.jpg", // ছবির পাথ
        descEn: "Fast wireless barcode scanning for retail counters, warehouses, and inventory checks.", // ইংরেজি বিবরণ
        descBn: "রিটেইল কাউন্টার, গুদাম এবং ইনভেন্টরি যাচাইয়ের জন্য দ্রুত ওয়্যারলেস বারকোড স্ক্যানার।" // বাংলা বিবরণ
    }, // ১ম পণ্য শেষ
    { // ২য় পণ্য
        id: 2, // ইউনিক আইডি
        nameEn: "Thermal Receipt Printer", // ইংরেজি নাম
        nameBn: "থার্মাল রিসিপ্ট প্রিন্টার", // বাংলা নাম
        category: "electronics", // ক্যাটাগরি
        price: 5500, // মূল্য (BDT)
        image: "images/Thermal%20Receipt%20Printer.jpg", // ছবির পাথ
        descEn: "Ink-free high-speed thermal billing printer suitable for shops, cafes, and POS desks.", // ইংরেজি বিবরণ
        descBn: "দোকান, ক্যাফে ও পস ডেস্কের জন্য কালি ছাড়াই দ্রুতগতির থার্মাল রিসিপ্ট প্রিন্টার।" // বাংলা বিবরণ
    }, // ২য় পণ্য
    { // ৩য় পণ্য
        id: 3, // ইউনিক আইডি
        nameEn: "Executive Office Chair", // ইংরেজি নাম
        nameBn: "এক্সিকিউটিভ অফিস চেয়ার", // বাংলা নাম
        category: "office", // ক্যাটাগরি
        price: 9000, // মূল্য (BDT)
        image: "images/Executive%20Office%20Chair.jpg", // ছবির পাথ
        descEn: "Ergonomic seating with lumbar support, height adjustment, and smooth rolling casters.", // ইংরেজি বিবরণ
        descBn: "কোমরের সাপোর্ট, উচ্চতা নিয়ন্ত্রণ ও মসৃণ চাকার সুবিধাযুক্ত আরামদায়ক অফিস চেয়ার।" // বাংলা বিবরণ
    }, // ৩য় পণ্য
    { // ৪র্থ পণ্য
        id: 4, // ইউনিক আইডি
        nameEn: "A4 Paper Bundle (5 Reams)", // ইংরেজি নাম
        nameBn: "A4 পেপার বান্ডেল (৫ রিম)", // বাংলা নাম
        category: "office", // ক্যাটাগরি
        price: 2200, // মূল্য (BDT)
        image: "images/A4%20Paper%20Bundle%20%20A4.jpg", // ছবির পাথ
        descEn: "Smooth 5-ream A4 copy paper pack for laser printers, inkjet printers, and office documents.", // ইংরেজি বিবরণ
        descBn: "লেজার ও ইনকজেট প্রিন্টার এবং অফিসের নথির জন্য ৫ রিমের মসৃণ A4 পেপার বান্ডেল।" // ৪র্থ পণ্য
    }, // ৪র্থ পণ্য
    { // ৫ম পণ্য
        id: 5, // ইউনিক আইডি
        nameEn: "Corporate Polo Shirt", // ইংরেজি নাম
        nameBn: "কর্পোরেট পোলো শার্ট", // বাংলা নাম
        category: "fashion", // ক্যাটাগরি
        price: 1200, // মূল্য (BDT)
        image: "images/corporate%20polo%20shirt.jpg", // ছবির পাথ
        descEn: "Breathable team uniform polo shirt designed for daily office wear and brand events.", // ইংরেজি বিবরণ
        descBn: "প্রতিদিনের অফিস ও ব্র্যান্ড ইভেন্টের জন্য আরামদায়ক কর্পোরেট পোলো শার্ট।" // ৫ম পণ্য
    }, // ৫ম পণ্য
    { // ৬ষ্ঠ পণ্য
        id: 6, // ইউনিক আইডি
        nameEn: "Leather Business Bag", // ইংরেজি নাম
        nameBn: "লেদার বিজনেস ব্যাগ", // বাংলা নাম
        category: "fashion", // ক্যাটাগরি
        price: 4500, // মূল্য (BDT)
        image: "images/Leather%20Business%20Bag.jpg", // ছবির পাথ
        descEn: "Structured business bag with padded compartments for laptops, files, and chargers.", // ইংরেজি বিবরণ
        descBn: "ল্যাপটপ, ফাইল ও চার্জার গুছিয়ে রাখার জন্য মজবুত লেদার বিজনেস ব্যাগ।" // ৬ষ্ঠ পণ্য
    }, // ৬ষ্ঠ পণ্য
    { // 7ম পণ্য
        id: 7, // ইউনিক আইডি
        nameEn: "Photocopy Machine", // ইংরেজি নাম
        nameBn: "ফটোকপি মেশিন", // বাংলা নাম
        category: "electronics", // ক্যাটাগরি
        price: 145000, // মূল্য (BDT)
        image: "images/photo%20copy%20machine.jpg", // ছবির পাথ
        descEn: "High-performance photocopy machine designed for fast, clear, and efficient document copying, printing, and scanning for offices and businesses.", // ইংরেজি বিবরণ
        descBn: "অফিস ও ব্যবসা প্রতিষ্ঠানের জন্য দ্রুত, স্পষ্ট ও উন্নতমানের ডকুমেন্ট ফটোকপি, প্রিন্ট ও স্ক্যান করার উপযোগী আধুনিক ফটোকপি মেশিন।" // 7ম পণ্য
    } // 7ম পণ্য

]; // পণ্যের অ্যারে শেষ

// ইংরেজি সংখ্যাকে বাংলা সংখ্যায় রূপান্তর করার ফাংশন // সংখ্যা কনভার্টার
function toBanglaNumber(num) { // ফাংশন শুরু
    const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']; // বাংলা অঙ্কের তালিকা
    return num.toString().replace(/\d/g, digit => banglaDigits[digit]); // প্রতিটি অঙ্ক বদলে ফেরত দেয়
} // ফাংশন শেষ

// বর্তমান ভাষা অনুযায়ী টাকায় (BDT / ৳) দাম ফরম্যাট করার ফাংশন // প্রাইস ফরম্যাটার
function formatPrice(product) { // ফাংশন শুরু
    const currency = translations[currentLang].currency; // বর্তমান মুদ্রার চিহ্ন
    const amount = currentLang === 'bn' ? toBanglaNumber(product.price) : product.price; // ভাষা অনুযায়ী সংখ্যা
    return currency + amount; // মুদ্রা ও দাম যুক্ত করে ফেরত দেয়
} // ফাংশন শেষ

// চেকআউটের জন্য সক্রিয় পণ্য তালিকা // অ্যাক্টিভ আইটেম
function getCheckoutItems() { // ফাংশন শুরু
    return directCheckoutItem ? [directCheckoutItem] : cart; // সরাসরি আইটেম থাকলে সেটি, নইলে কার্ট
} // ফাংশন শেষ

// Buy Now বাটনে ক্লিক করলে সরাসরি চেকআউট মডাল খোলার ফাংশন // সরাসরি চেকআউট
function buyNow(id) { // ফাংশন শুরু
    const product = products.find(prod => prod.id === id); // আইডি দিয়ে পণ্য খোঁজে
    if (!product) return; // পণ্য না পেলে বের হয়
    directCheckoutItem = { id: id, qty: 1 }; // ১টি পরিমাণে সেট করে
    openCheckoutModal(); // চেকআউট মডাল খোলে
} // ফাংশন শেষ
// ওয়েবসাইটের সব স্ট্যাটিক টেক্সট ভাষা অনুযায়ী আপডেট করার ফাংশন // UI ভাষা আপডেটার
function updateLanguageUI() { // ফাংশন শুরু
    const t = translations[currentLang]; // বর্তমান ভাষার অনুবাদ
    document.documentElement.lang = currentLang; // html lang অ্যাট্রিবিউট বদলায়
    document.getElementById('logoText').innerHTML = t.logoHtml; // লোগো আপডেট
    document.getElementById('searchInput').placeholder = t.searchPlaceholder; // সার্চ প্লেসহোল্ডার
    document.getElementById('cartLabel').innerText = t.cartLabel; // কার্ট লেবেল
    document.getElementById('heroTitle').innerText = t.heroTitle; // হিরো শিরোনাম
    document.getElementById('heroSubtitle').innerText = t.heroSubtitle; // হিরো সাবটাইটেল
    document.getElementById('catAll').innerText = t.catAll; // All বাটন
    document.getElementById('catElectronics').innerText = t.catElectronics; // Electronics বাটন
    document.getElementById('catOffice').innerText = t.catOffice; // Office বাটন
    document.getElementById('catFashion').innerText = t.catFashion; // Fashion বাটন

    document.getElementById('cartDrawerTitle').innerText = t.cartDrawerTitle; // কার্ট শিরোনাম
    document.getElementById('totalLabel').innerText = t.totalLabel; // মোট লেবেল
    document.getElementById('checkoutBtn').innerText = t.checkoutBtn; // চেকআউট বাটন

    document.getElementById('footerBrandName').innerHTML = t.logoHtml; // ফুটার ব্র্যান্ড
    document.getElementById('footerDesc').innerText = t.footerDesc; // ফুটার বিবরণ
    document.getElementById('footerLinksTitle').innerText = t.footerLinksTitle; // ফুটার লিংক শিরোনাম
    document.getElementById('linkHome').innerText = t.linkHome; // হোম লিংক
    document.getElementById('linkAllProducts').innerText = t.linkAllProducts; // সব পণ্য লিংক
    document.getElementById('linkAbout').innerText = t.linkAbout; // পরিচিতি লিংক
    document.getElementById('footerCatTitle').innerText = t.footerCatTitle; // ফুটার ক্যাটাগরি শিরোনাম
    document.getElementById('fCatElectronics').innerText = t.catElectronics; // ফুটার ইলেকট্রনিক্স
    document.getElementById('fCatOffice').innerText = t.catOffice; // ফুটার অফিস
    document.getElementById('fCatFashion').innerText = t.catFashion; // ফুটার ফ্যাশন
    document.getElementById('footerContactTitle').innerText = t.footerContactTitle; // যোগাযোগ শিরোনাম
    document.getElementById('contactLocation').innerText = t.contactLocation; // ঠিকানা
    document.getElementById('footerCopyright').innerText = t.footerCopyright; // কপিরাইট

    document.getElementById('checkoutModalTitle').innerText = t.checkoutModalTitle; // চেকআউট শিরোনাম
    document.getElementById('labelCustomerName').innerText = t.labelCustomerName; // নাম লেবেল
    document.getElementById('customerName').placeholder = t.placeholderName; // নাম প্লেসহোল্ডার
    document.getElementById('labelCustomerPhone').innerText = t.labelCustomerPhone; // ফোন লেবেল
    document.getElementById('customerPhone').placeholder = t.placeholderPhone; // ফোন প্লেসহোল্ডার

    const emailLabel = document.getElementById('labelCustomerEmail'); // ইমেইল লেবেল এলিমেন্ট
    const emailInput = document.getElementById('customerEmail'); // ইমেইল ইনপুট এলিমেন্ট
    if (emailLabel) emailLabel.innerText = t.labelCustomerEmail; // থাকলে লেবেল বদলায়
    if (emailInput) emailInput.placeholder = t.placeholderEmail; // থাকলে প্লেসহোল্ডার বদলায়

    document.getElementById('labelCustomerAddress').innerText = t.labelCustomerAddress; // ঠিকানা লেবেল
    document.getElementById('customerAddress').placeholder = t.placeholderAddress; // ঠিকানা প্লেসহোল্ডার
    if (!isSubmittingOrder) { // সাবমিট না চললে বাটনের টেক্সট বদলায়
        document.getElementById('submitOrderBtn').innerText = t.submitOrderBtn; // সাবমিট বাটন টেক্সট
    } // শর্ত শেষ

    document.getElementById('btnEn').classList.toggle('active', currentLang === 'en'); // EN অ্যাক্টিভ ক্লাস
    document.getElementById('btnBn').classList.toggle('active', currentLang === 'bn'); // BN অ্যাক্টিভ ক্লাস

    renderProducts(); // পণ্য গ্রিড পুনরায় রেন্ডার
    renderCart(); // কার্ট পুনরায় রেন্ডার
    updateCheckoutSummary(); // চেকআউট সামারি আপডেট
} // ফাংশন শেষ

// স্ক্রিনে পণ্যের কার্ডগুলো তৈরি ও প্রদর্শন করার ফাংশন // প্রোডাক্ট রেন্ডারার
function renderProducts() { // ফাংশন শুরু
    const grid = document.getElementById('productGrid'); // গ্রিড কন্টেইনার
    const searchTerm = document.getElementById('searchInput').value.toLowerCase(); // সার্চ শব্দ
    grid.innerHTML = ''; // আগের কার্ড পরিষ্কার

    const filtered = products.filter(p => { // ক্যাটাগরি ও সার্চ অনুযায়ী ফিল্টার
        const matchesCat = currentCategory === 'all' || p.category === currentCategory; // ক্যাটাগরি মিল
        const name = currentLang === 'bn' ? p.nameBn : p.nameEn; // বর্তমান ভাষার নাম
        const matchesSearch = name.toLowerCase().includes(searchTerm); // সার্চ মিল
        return matchesCat && matchesSearch; // উভয় শর্ত সত্য হলে রাখে
    }); // ফিল্টার শেষ

    filtered.forEach(p => { // প্রতিটি পণ্যের জন্য কার্ড বানায়
        const card = document.createElement('div'); // কার্ড div
        card.className = 'product-card'; // কার্ড ক্লাস
        const productName = currentLang === 'bn' ? p.nameBn : p.nameEn; // প্রদর্শিত নাম
        card.innerHTML = `
            <div class="product-img">
                <img src="${p.image}" alt="${productName}" loading="lazy" onerror="this.onerror=null;this.src='https://placehold.co/400x300/e2e8f0/0f172a?text=Product';">
            </div>
            <div>
                <div class="product-title" onclick="openProductModal(${p.id})">${productName}</div>
                <div class="product-price">${formatPrice(p)}</div>
            </div>
            <div class="card-actions">
                <button type="button" class="buy-now-btn" onclick="buyNow(${p.id})">${translations[currentLang].buyNow}</button>
                <button type="button" class="add-btn" onclick="addToCart(${p.id})">${translations[currentLang].addToCart}</button>
            </div>
        `; // কার্ডের HTML টেমপ্লেট
        grid.appendChild(card); // গ্রিডে কার্ড যুক্ত করে
    }); // লুপ শেষ
} // ফাংশন শেষ

// কার্টে পণ্য যোগ করার ফাংশন // addToCart
function addToCart(id) { // ফাংশন শুরু
    const existing = cart.find(item => item.id === id); // আগে থেকেই কার্টে আছে কি না
    if (existing) { // থাকলে পরিমাণ বাড়ায়
        existing.qty += 1; // qty +1
    } else { // না থাকলে নতুন আইটেম যোগ করে
        cart.push({ id: id, qty: 1 }); // নতুন এন্ট্রি
    } // শর্ত শেষ
    renderCart(); // কার্ট আপডেট করে
} // ফাংশন শেষ

// কার্টে পণ্যের পরিমাণ কমানো বা বাড়ানোর ফাংশন // changeQty
function changeQty(id, delta) { // ফাংশন শুরু
    const item = cart.find(i => i.id === id); // সংশ্লিষ্ট আইটেম খোঁজে
    if (!item) return; // না থাকলে বের হয়
    item.qty += delta; // পরিমাণ পরিবর্তন করে
    if (item.qty <= 0) { // শূন্য বা কম হলে কার্ট থেকে বাদ দেয়
        cart = cart.filter(i => i.id !== id); // ফিল্টার করে বাদ
    } // শর্ত শেষ
    renderCart(); // কার্ট আপডেট করে
} // ফাংশন শেষ

// কার্ট ড্রয়ার এবং উপরের কার্ট কাউন্ট আপডেট করার ফাংশন // renderCart
function renderCart() { // ফাংশন শুরু
    const cartItemsDiv = document.getElementById('cartItems'); // কার্ট তালিকা div
    const cartCountSpan = document.getElementById('cartCount'); // হেডার কাউন্ট span
    const cartTotalSpan = document.getElementById('cartTotal'); // মোট দাম span

    cartItemsDiv.innerHTML = ''; // আগের আইটেম পরিষ্কার
    let totalItems = 0; // মোট পণ্যের সংখ্যা
    let totalPrice = 0; // মোট টাকা

    if (cart.length === 0) { // কার্ট খালি হলে
        cartItemsDiv.innerHTML = `<p>${translations[currentLang].emptyCart}</p>`; // খালি বার্তা দেখায়
    } else { // পণ্য থাকলে
        cart.forEach(item => { // প্রতিটি আইটেম রেন্ডার
            const p = products.find(prod => prod.id === item.id); // প্রোডাক্ট ডেটা
            if (!p) return; // না থাকলে স্কিপ
            totalItems += item.qty; // সংখ্যা যোগ
            totalPrice += p.price * item.qty; // মূল্য যোগ

            const itemName = currentLang === 'bn' ? p.nameBn : p.nameEn; // নাম
            const qtyDisplay = currentLang === 'bn' ? toBanglaNumber(item.qty) : item.qty; // সংখ্যা ফরম্যাট

            const div = document.createElement('div'); // সারি div
            div.className = 'cart-item'; // ক্লাস
            div.innerHTML = `
                <div>
                    <strong>${itemName}</strong><br>
                    <small>${formatPrice(p)}</small>
                </div>
                <div class="qty-controls">
                    <button type="button" class="qty-btn" onclick="changeQty(${p.id}, -1)">-</button>
                    <span>${qtyDisplay}</span>
                    <button type="button" class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
                </div>
            `; // কার্ট আইটেমের HTML
            cartItemsDiv.appendChild(div); // তালিকায় যুক্ত
        }); // লুপ শেষ
    } // শর্ত শেষ

    cartCountSpan.innerText = currentLang === 'bn' ? toBanglaNumber(totalItems) : totalItems; // কাউন্ট আপডেট
    const formattedTotal = currentLang === 'bn' ? toBanglaNumber(totalPrice) : totalPrice; // মোট সংখ্যা
    cartTotalSpan.innerText = translations[currentLang].currency + formattedTotal; // মোট দাম আপডেট
    updateCheckoutSummary(); // চেকআউট সামারি আপডেট
} // ফাংশন শেষ

// চেকআউট মডালে আইটেম ও মোট দামের সংক্ষিপ্ত লাইন আপডেট // updateCheckoutSummary
function updateCheckoutSummary() { // ফাংশন শুরু
    const summaryEl = document.getElementById('checkoutSummaryText'); // সামারি এলিমেন্ট
    if (!summaryEl) return; // না থাকলে বের হয়

    const isBn = currentLang === 'bn'; // বাংলা কি না
    const currency = translations[currentLang].currency; // মুদ্রা
    let totalItems = 0; // মোট আইটেম
    let totalPrice = 0; // মোট টাকা

    getCheckoutItems().forEach(item => { // সক্রিয় আইটেম হিসাব
        const p = products.find(prod => prod.id === item.id); // প্রোডাক্ট খোঁজে
        if (!p) return; // না থাকলে স্কিপ
        totalItems += item.qty; // সংখ্যা যোগ
        totalPrice += p.price * item.qty; // মূল্য যোগ
    }); // লুপ শেষ

    const itemsText = isBn ? toBanglaNumber(totalItems) : totalItems; // সংখ্যা ফরম্যাট
    const priceText = isBn ? toBanglaNumber(totalPrice) : totalPrice; // দাম ফরম্যাট
    summaryEl.innerText = `${translations[currentLang].checkoutSummaryPrefix} ${itemsText} | ${translations[currentLang].totalLabel} ${currency}${priceText}`; // সামারি টেক্সট
} // ফাংশন শেষ

// English বাটনে ক্লিক করলে ভাষা ইংরেজি হবে // EN ইভেন্ট
document.getElementById('btnEn').addEventListener('click', () => { // ক্লিক লিসেনার
    currentLang = 'en'; // ভাষা en
    updateLanguageUI(); // UI আপডেট
}); // লিসেনার শেষ

// বাংলা বাটনে ক্লিক করলে ভাষা বাংলা হবে // BN ইভেন্ট
document.getElementById('btnBn').addEventListener('click', () => { // ক্লিক লিসেনার
    currentLang = 'bn'; // ভাষা bn
    updateLanguageUI(); // UI আপডেট
}); // লিসেনার শেষ

// সার্চ ইনপুটে কিছু লিখলে পণ্য ফিল্টার হবে // সার্চ ইভেন্ট
document.getElementById('searchInput').addEventListener('input', renderProducts); // ইনপুট লিসেনার

// ক্যাটাগরি সেট করার সাধারণ ফাংশন // setCategory
function setCategory(cat) { // ফাংশন শুরু
    currentCategory = cat; // ক্যাটাগরি সেট
    document.querySelectorAll('.cat-btn').forEach(b => { // অ্যাক্টিভ বাটন আপডেট
        b.classList.toggle('active', b.getAttribute('data-cat') === cat); // মিললে active
    }); // লুপ শেষ
    renderProducts(); // গ্রিড আপডেট
} // ফাংশন শেষ

// উপরের ক্যাটাগরি বাটনগুলোতে ক্লিক ইভেন্ট // ক্যাটাগরি বাটন লিসেনার
document.querySelectorAll('.cat-btn').forEach(btn => { // প্রতিটি বাটন
    btn.addEventListener('click', () => setCategory(btn.getAttribute('data-cat'))); // ক্লিকে সেট
}); // লুপ শেষ

// ফুটারের ক্যাটাগরি লিংকগুলোতে ক্লিক ইভেন্ট // ফুটার ক্যাটাগরি লিসেনার
document.querySelectorAll('.footer-cat-link').forEach(link => { // প্রতিটি লিংক
    link.addEventListener('click', () => setCategory(link.getAttribute('data-cat'))); // ক্লিকে সেট
}); // লুপ শেষ

// কার্ট ড্রয়ার ও মডাল রেফারেন্স // DOM রেফারেন্স
const cartDrawer = document.getElementById('cartDrawer'); // কার্ট ড্রয়ার
const overlay = document.getElementById('overlay'); // ওভারলে
const productModal = document.getElementById('productModal'); // প্রোডাক্ট মডাল
const checkoutModal = document.getElementById('checkoutModal'); // চেকআউট মডাল

// কোনো ড্রয়ার বা মডাল খোলা থাকলে ওভারলে দেখানোর ফাংশন // syncOverlay
function syncOverlay() { // ফাংশন শুরু
    const anyOpen = cartDrawer.classList.contains('open') || // কার্ট খোলা কি না
        productModal.classList.contains('show') || // প্রোডাক্ট মডাল খোলা কি না
        checkoutModal.classList.contains('show'); // চেকআউট মডাল খোলা কি না
    overlay.classList.toggle('show', anyOpen); // ওভারলে টগল
} // ফাংশন শেষ

// কার্ট বাটনে ক্লিক করলে ড্রয়ার খুলবে // কার্ট টগল
document.getElementById('cartToggle').addEventListener('click', () => { // ক্লিক লিসেনার
    closeProductModal(); // অন্য মডাল বন্ধ
    closeCheckoutModal(); // চেকআউট মডাল বন্ধ
    cartDrawer.classList.add('open'); // কার্ট খোলে
    syncOverlay(); // ওভারলে আপডেট
}); // লিসেনার শেষ

// কার্ট বন্ধ করার ফাংশন // closeCartDrawer
function closeCartDrawer() { // ফাংশন শুরু
    cartDrawer.classList.remove('open'); // কার্ট বন্ধ
    syncOverlay(); // ওভারলে আপডেট
} // ফাংশন শেষ

// নির্বাচিত পণ্যের বিস্তারিত মডাল খোলার ফাংশন // openProductModal
function openProductModal(id) { // ফাংশন শুরু
    const p = products.find(prod => prod.id === id); // পণ্য খোঁজে
    if (!p) return; // না থাকলে বের হয়

    const isBn = currentLang === 'bn'; // বাংলা কি না
    document.getElementById('modalImg').src = p.image; // ছবি সেট
    document.getElementById('modalImg').alt = isBn ? p.nameBn : p.nameEn; // alt টেক্সট
    document.getElementById('modalCategory').innerText = p.category; // ক্যাটাগরি
    document.getElementById('modalTitle').innerText = isBn ? p.nameBn : p.nameEn; // শিরোনাম
    document.getElementById('modalPrice').innerText = formatPrice(p); // দাম
    document.getElementById('modalDesc').innerText = (isBn ? p.descBn : p.descEn) || ''; // বিবরণ

    const buyNowBtn = document.getElementById('modalBuyNowBtn'); // Buy Now বাটন
    buyNowBtn.innerText = translations[currentLang].buyNow; // বাটন টেক্সট
    buyNowBtn.onclick = () => { // ক্লিক হ্যান্ডলার
        buyNow(p.id); // সরাসরি চেকআউট
    }; // হ্যান্ডলার শেষ

    const addBtn = document.getElementById('modalAddBtn'); // Add to Cart বাটন
    addBtn.innerText = translations[currentLang].addToCart; // বাটন টেক্সট
    addBtn.onclick = () => { // ক্লিক হ্যান্ডলার
        addToCart(p.id); // কার্টে যোগ
        closeProductModal(); // মডাল বন্ধ
    }; // হ্যান্ডলার শেষ

    closeCartDrawer(); // কার্ট বন্ধ
    closeCheckoutModal(); // চেকআউট বন্ধ
    productModal.classList.add('show'); // মডাল খোলে
    syncOverlay(); // ওভারলে আপডেট
} // ফাংশন শেষ

// বিস্তারিত মডাল বন্ধ করার ফাংশন // closeProductModal
function closeProductModal() { // ফাংশন শুরু
    productModal.classList.remove('show'); // মডাল বন্ধ
    syncOverlay(); // ওভারলে আপডেট
} // ফাংশন শেষ

// চেকআউট মডাল খোলার ফাংশন // openCheckoutModal
function openCheckoutModal() { // ফাংশন শুরু
    updateCheckoutSummary(); // সামারি আপডেট
    closeCartDrawer(); // কার্ট বন্ধ
    closeProductModal(); // প্রোডাক্ট মডাল বন্ধ
    checkoutModal.classList.add('show'); // চেকআউট খোলে
    checkoutModal.removeAttribute('aria-hidden'); // খোলা অবস্থায় aria-hidden সরিয়ে দেয়
    syncOverlay(); // ওভারলে আপডেট
} // ফাংশন শেষ

// চেকআউট মডাল বন্ধ করার ফাংশন // closeCheckoutModal
function closeCheckoutModal() { // ফাংশন শুরু
    if (checkoutModal.contains(document.activeElement)) { // মডালের ভেতরে ফোকাস থাকলে
        document.activeElement.blur(); // ফোকাস সরিয়ে দেয় (aria-hidden ওয়ার্নিং এড়াতে)
    } // শর্ত শেষ
    directCheckoutItem = null; // সরাসরি আইটেম রিসেট
    checkoutModal.classList.remove('show'); // চেকআউট বন্ধ
    checkoutModal.setAttribute('aria-hidden', 'true'); // বন্ধ অবস্থায় aria-hidden সেট করে
    syncOverlay(); // ওভারলে আপডেট
} // ফাংশন শেষ

document.getElementById('closeCart').addEventListener('click', closeCartDrawer); // কার্ট বন্ধ বাটন
document.getElementById('closeModal').addEventListener('click', closeProductModal); // মডাল বন্ধ বাটন
document.getElementById('closeCheckoutModal').addEventListener('click', closeCheckoutModal); // চেকআউট বন্ধ বাটন
overlay.addEventListener('click', () => { // ওভারলে ক্লিকে সব বন্ধ
    closeCartDrawer(); // কার্ট বন্ধ
    closeProductModal(); // প্রোডাক্ট মডাল বন্ধ
    closeCheckoutModal(); // চেকআউট মডাল বন্ধ
}); // লিসেনার শেষ

// অর্ডার কনফার্ম বাটনে ক্লিক করলে চেকআউট ফর্ম মডাল খুলবে // checkoutBtn
document.getElementById('checkoutBtn').addEventListener('click', () => { // ক্লিক লিসেনার
    if (cart.length === 0) { // কার্ট খালি হলে সতর্কতা
        alert(translations[currentLang].emptyCart); // অ্যালার্ট
        return; // বের হয়
    } // শর্ত শেষ
    directCheckoutItem = null; // কার্ট চেকআউট মোড
    openCheckoutModal(); // মডাল খোলে
}); // লিসেনার শেষ

// চেকআউট ফর্ম সাবমিট করলে Google Apps Script Web App-এ অর্ডার পাঠাবে // checkoutForm submit
document.getElementById('checkoutForm').addEventListener('submit', async (e) => { // async সাবমিট লিসেনার
    e.preventDefault(); // পেজ রিলোড বন্ধ
    if (isSubmittingOrder) return; // ইতোমধ্যে সাবমিট হলে আটকায়

    const activeItems = getCheckoutItems(); // সক্রিয় পণ্য তালিকা
    if (activeItems.length === 0) { // খালি হলে বের হয়
        alert(translations[currentLang].emptyCart); // অ্যালার্ট
        closeCheckoutModal(); // মডাল বন্ধ
        return; // বের হয়
    } // শর্ত শেষ

    const customerName = document.getElementById('customerName').value.trim(); // কাস্টমারের নাম
    const customerPhone = document.getElementById('customerPhone').value.trim(); // কাস্টমারের ফোন
    const customerEmail = document.getElementById('customerEmail')?.value.trim() || ''; // কাস্টমারের ইমেইল (থাকলে)
    const customerAddress = document.getElementById('customerAddress').value.trim(); // ডেলিভারি ঠিকানা

    const payload = { // Web App-এ পাঠানোর ডেটা
        lang: currentLang, // বর্তমান ভাষা
        customer: { // কাস্টমার তথ্য
            name: customerName, // নাম
            phone: customerPhone, // ফোন
            email: customerEmail, // ইমেইল
            address: customerAddress // ঠিকানা
        }, // কাস্টমার অবজেক্ট শেষ
        items: activeItems.map(item => { // নির্বাচিত পণ্যের তালিকা
            const p = products.find(prod => prod.id === item.id); // প্রোডাক্ট খোঁজে
            return p ? { // পাওয়া গেলে পেলোড আইটেম
                id: p.id, // আইডি
                nameEn: p.nameEn, // ইংরেজি নাম
                nameBn: p.nameBn, // বাংলা নাম
                price: p.price, // একক মূল্য
                qty: item.qty // পরিমাণ
            } : null; // না পেলে null
        }).filter(Boolean) // null বাদ দেয়
    }; // পেলোড শেষ

    const submitBtn = document.getElementById('submitOrderBtn'); // সাবমিট বাটন
    const originalBtnText = submitBtn.innerText; // আগের টেক্সট সংরক্ষণ
    isSubmittingOrder = true; // লক চালু
    submitBtn.disabled = true; // বাটন ডিজেবল
    submitBtn.innerText = translations[currentLang].sendingOrder; // লোডিং টেক্সট

    try { // নেটওয়ার্ক কল শুরু
        await fetch(APPS_SCRIPT_URL, { // CORS এড়াতে no-cors মোডে POST রিকোয়েস্ট
            method: 'POST', // HTTP মেথড
            mode: 'no-cors', // ব্রাউজার CORS ব্লক এড়াতে
            headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // কন্টেন্ট টাইপ
            body: JSON.stringify(payload) // JSON স্ট্রিং হিসেবে বডি
        }); // fetch শেষ

        // Send Order বাটনের ঠিক নিচে সফলতার মেসেজ দেখানোর জায়গা তৈরি
        let successMessage = document.getElementById('orderSuccessMessage'); // আগে তৈরি হয়েছে কি না পরীক্ষা
        if (!successMessage) { // না থাকলে নতুন মেসেজ এলিমেন্ট তৈরি
            successMessage = document.createElement('p'); // নতুন paragraph তৈরি
            successMessage.id = 'orderSuccessMessage'; // এলিমেন্টের ID নির্ধারণ
            successMessage.style.color = '#16834A'; // সবুজ রং
            successMessage.style.textAlign = 'center'; // মাঝখানে দেখানো
            successMessage.style.fontWeight = '600'; // লেখা একটু মোটা
            successMessage.style.marginTop = '12px'; // বাটন থেকে ফাঁকা জায়গা
            successMessage.style.fontSize = '14px'; // লেখার সাইজ
            successMessage.setAttribute('role', 'status'); // স্ক্রিন রিডারের জন্য স্ট্যাটাস
            submitBtn.insertAdjacentElement('afterend', successMessage); // বাটনের ঠিক নিচে বসানো
        } // মেসেজ এলিমেন্ট তৈরি শেষ

        successMessage.innerText = translations[currentLang].orderEmailsSent; // বর্তমান ভাষায় বার্তা
        successMessage.style.display = 'block'; // মেসেজ দৃশ্যমান করা

        if (directCheckoutItem) { // Buy Now হলে শুধু তা রিসেট
            directCheckoutItem = null; // রিসেট
        } else { // কার্ট চেকআউট হলে কার্ট খালি
            cart = []; // কার্ট খালি
        } // শর্ত শেষ

        document.getElementById('checkoutForm').reset(); // ফর্ম রিসেট
        renderCart(); // কার্ট UI আপডেট

        // সফলতার মেসেজ ৩ সেকেন্ড দেখানোর পর সরিয়ে ফেলা
        await new Promise(resolve => setTimeout(resolve, 3000)); // ৩ সেকেন্ড অপেক্ষা
        successMessage.style.display = 'none'; // সফলতার মেসেজ লুকানো
        closeCheckoutModal(); // ৩ সেকেন্ড পর চেকআউট মডাল বন্ধ
    } catch (err) { // নেটওয়ার্ক লেভেলে সত্যিকারের ব্যর্থতা হলে
        console.error('Order submit error:', err); // কনসোলে এরর লগ
        alert(translations[currentLang].orderFailed); // ব্যর্থতার বার্তা
    } finally { // সফল বা ব্যর্থ—উভয় ক্ষেত্রেই লক ছাড়ে
        isSubmittingOrder = false; // লক বন্ধ
        submitBtn.disabled = false; // বাটন সক্রিয়
        submitBtn.innerText = originalBtnText; // আগের টেক্সট ফিরিয়ে আনে
    } // finally শেষ
}); // লিসেনার শেষ

// পেজ লোড হওয়ার সাথে সাথে ডিফল্ট ইংরেজি ভাষায় ওয়েবসাইটটি চালু করা হলো // ইনিশিয়ালাইজেশন
updateLanguageUI(); // প্রথম রেন্ডার
