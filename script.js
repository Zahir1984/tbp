// script.js // সব ফিচার একসাথে রাখা প্রধান জাভাস্ক্রিপ্ট ফাইল
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx_agTiRf8CUc4baby9XPyN-FJ1-ORvl4hSvW6hYPjJVmuHtLQmwkEBuX-Uivs_6T9Btw/exec"; // Google Apps Script Web App URL
const HOME_DELIVERY_FEE = 100; // হোম ডেলিভারীর নির্ধারিত চার্জ (১০০ টাকা)
const SHARED_MOBILE_PAYMENT_NUMBER = "01700-000001"; // বিকাশ, নগদ ও রকেটের জন্য একক মোবাইল নম্বর
const PAYMENT_CONFIG = { // পেমেন্ট মেথড কনফিগারেশন শুরু
    cod: { type: "cod", logoUrl: "" }, // ক্যাশ অন ডেলিভারী কনফিগ
    nagad: { type: "mobile", logoUrl: "" }, // নগদ কনফিগ
    rocket: { type: "mobile", logoUrl: "" }, // রকেট কনফিগ
    bkash: { type: "mobile", logoUrl: "" } // বিকাশ কনফিগ
}; // PAYMENT_CONFIG শেষ
const REST_COUNTRIES_URL = "https://restcountries.com/v3.1/all?fields=name,cca2"; // সব দেশের তালিকা আনার API URL
const COUNTRIES_NOW_LIST_URL = "https://countriesnow.space/api/v0.1/countries/iso"; // ব্যাকআপ দেশের তালিকা API URL
const COUNTRIES_NOW_STATES_URL = "https://countriesnow.space/api/v0.1/countries/states"; // দেশের রাজ্য/জেলা API URL
const COUNTRIES_NOW_CITIES_URL = "https://countriesnow.space/api/v0.1/countries/state/cities"; // রাজ্য/জেলার শহর API URL
const WORLD_COUNTRIES_FALLBACK_URLS = [ // অনলাইন API ব্যর্থ হলে বিশ্বব্যাপী দেশের JSON ব্যাকআপ
    "https://raw.githubusercontent.com/mledoze/countries/master/countries.json", // GitHub raw লিংক
    "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json" // CDN ব্যাকআপ (শুধু রেফারেন্স)
]; // WORLD_COUNTRIES_FALLBACK_URLS শেষ
const BD_GEOCODE_DISTRICTS_URLS = [ // বাংলাদেশের জেলার প্রাথমিক JSON URL তালিকা
    "https://raw.githubusercontent.com/nuhil/bangladesh-geocode/master/districts/districts.json", // GitHub raw লিংক
    "https://cdn.jsdelivr.net/gh/nuhil/bangladesh-geocode@master/districts/districts.json" // jsDelivr CDN লিংক
]; // BD_GEOCODE_DISTRICTS_URLS শেষ
const BD_GEOCODE_UPAZILAS_URLS = [ // বাংলাদেশের উপজেলার প্রাথমিক JSON URL তালিকা
    "https://raw.githubusercontent.com/nuhil/bangladesh-geocode/master/upazilas/upazilas.json", // GitHub raw লিংক
    "https://cdn.jsdelivr.net/gh/nuhil/bangladesh-geocode@master/upazilas/upazilas.json" // jsDelivr CDN লিংক
]; // BD_GEOCODE_UPAZILAS_URLS শেষ
const BD_UNIONS_URLS = [ // বাংলাদেশের ইউনিয়নের প্রাথমিক JSON URL তালিকা
    "https://raw.githubusercontent.com/nuhil/bangladesh-geocode/master/unions/unions.json", // GitHub raw লিংক
    "https://cdn.jsdelivr.net/gh/nuhil/bangladesh-geocode@master/unions/unions.json" // jsDelivr CDN লিংক
]; // BD_UNIONS_URLS শেষ
const BD_FALLBACK_DISTRICTS_URLS = [ // বাংলাদেশের জেলার ব্যাকআপ JSON URL তালিকা
    "https://raw.githubusercontent.com/ifahimreza/bangladesh-geojson/master/src/data/bd-districts.json", // GitHub raw ব্যাকআপ লিংক
    "https://cdn.jsdelivr.net/gh/ifahimreza/bangladesh-geojson@master/src/data/bd-districts.json" // jsDelivr CDN ব্যাকআপ লিংক
]; // BD_FALLBACK_DISTRICTS_URLS শেষ
const BD_FALLBACK_UPAZILAS_URLS = [ // বাংলাদেশের উপজেলার ব্যাকআপ JSON URL তালিকা
    "https://raw.githubusercontent.com/ifahimreza/bangladesh-geojson/master/src/data/bd-upazilas.json", // GitHub raw ব্যাকআপ লিংক
    "https://cdn.jsdelivr.net/gh/ifahimreza/bangladesh-geojson@master/src/data/bd-upazilas.json" // jsDelivr CDN ব্যাকআপ লিংক
]; // BD_FALLBACK_UPAZILAS_URLS শেষ
const ALL_ISO_COUNTRIES = [ // অফলাইন ব্যাকআপের জন্য পূর্ণ ১৯৫টি ISO দেশের তালিকা
    { code: 'AF', name: 'Afghanistan' }, { code: 'AL', name: 'Albania' }, { code: 'DZ', name: 'Algeria' }, // ১-৩
    { code: 'AD', name: 'Andorra' }, { code: 'AO', name: 'Angola' }, { code: 'AG', name: 'Antigua and Barbuda' }, // ৪-৬
    { code: 'AR', name: 'Argentina' }, { code: 'AM', name: 'Armenia' }, { code: 'AU', name: 'Australia' }, // ৭-৯
    { code: 'AT', name: 'Austria' }, { code: 'AZ', name: 'Azerbaijan' }, { code: 'BS', name: 'Bahamas' }, // ১০-১২
    { code: 'BH', name: 'Bahrain' }, { code: 'BD', name: 'Bangladesh' }, { code: 'BB', name: 'Barbados' }, // ১৩-১৫
    { code: 'BY', name: 'Belarus' }, { code: 'BE', name: 'Belgium' }, { code: 'BZ', name: 'Belize' }, // ১৬-১৮
    { code: 'BJ', name: 'Benin' }, { code: 'BT', name: 'Bhutan' }, { code: 'BO', name: 'Bolivia' }, // ১৯-২১
    { code: 'BA', name: 'Bosnia and Herzegovina' }, { code: 'BW', name: 'Botswana' }, { code: 'BR', name: 'Brazil' }, // ২২-২৪
    { code: 'BN', name: 'Brunei' }, { code: 'BG', name: 'Bulgaria' }, { code: 'BF', name: 'Burkina Faso' }, // ২৫-২৭
    { code: 'BI', name: 'Burundi' }, { code: 'CV', name: 'Cabo Verde' }, { code: 'KH', name: 'Cambodia' }, // ২৮-৩০
    { code: 'CM', name: 'Cameroon' }, { code: 'CA', name: 'Canada' }, { code: 'CF', name: 'Central African Republic' }, // ৩১-৩৩
    { code: 'TD', name: 'Chad' }, { code: 'CL', name: 'Chile' }, { code: 'CN', name: 'China' }, // ৩৪-৩৬
    { code: 'CO', name: 'Colombia' }, { code: 'KM', name: 'Comoros' }, { code: 'CG', name: 'Congo' }, // ৩৭-৩৯
    { code: 'CR', name: 'Costa Rica' }, { code: 'HR', name: 'Croatia' }, { code: 'CU', name: 'Cuba' }, // ৪০-৪২
    { code: 'CY', name: 'Cyprus' }, { code: 'CZ', name: 'Czechia' }, { code: 'CD', name: 'DR Congo' }, // ৪৩-৪৫
    { code: 'DK', name: 'Denmark' }, { code: 'DJ', name: 'Djibouti' }, { code: 'DM', name: 'Dominica' }, // ৪৬-৪৮
    { code: 'DO', name: 'Dominican Republic' }, { code: 'EC', name: 'Ecuador' }, { code: 'EG', name: 'Egypt' }, // ৪৯-৫১
    { code: 'SV', name: 'El Salvador' }, { code: 'GQ', name: 'Equatorial Guinea' }, { code: 'ER', name: 'Eritrea' }, // ৫২-৫৪
    { code: 'EE', name: 'Estonia' }, { code: 'SZ', name: 'Eswatini' }, { code: 'ET', name: 'Ethiopia' }, // ৫৫-৫৭
    { code: 'FJ', name: 'Fiji' }, { code: 'FI', name: 'Finland' }, { code: 'FR', name: 'France' }, // ৫৮-৬০
    { code: 'GA', name: 'Gabon' }, { code: 'GM', name: 'Gambia' }, { code: 'GE', name: 'Georgia' }, // ৬১-৬৩
    { code: 'DE', name: 'Germany' }, { code: 'GH', name: 'Ghana' }, { code: 'GR', name: 'Greece' }, // ৬৪-৬৬
    { code: 'GD', name: 'Grenada' }, { code: 'GT', name: 'Guatemala' }, { code: 'GN', name: 'Guinea' }, // ৬৭-৬৯
    { code: 'GW', name: 'Guinea-Bissau' }, { code: 'GY', name: 'Guyana' }, { code: 'HT', name: 'Haiti' }, // ৭০-৭২
    { code: 'HN', name: 'Honduras' }, { code: 'HU', name: 'Hungary' }, { code: 'IS', name: 'Iceland' }, // ৭৩-৭৫
    { code: 'IN', name: 'India' }, { code: 'ID', name: 'Indonesia' }, { code: 'IR', name: 'Iran' }, // ৭৬-৭৮
    { code: 'IQ', name: 'Iraq' }, { code: 'IE', name: 'Ireland' }, { code: 'IL', name: 'Israel' }, // ৭৯-৮১
    { code: 'IT', name: 'Italy' }, { code: 'JM', name: 'Jamaica' }, { code: 'JP', name: 'Japan' }, // ৮২-৮৪
    { code: 'JO', name: 'Jordan' }, { code: 'KZ', name: 'Kazakhstan' }, { code: 'KE', name: 'Kenya' }, // ৮৫-৮৭
    { code: 'KI', name: 'Kiribati' }, { code: 'KP', name: 'North Korea' }, { code: 'KR', name: 'South Korea' }, // ৮৮-৯০
    { code: 'KW', name: 'Kuwait' }, { code: 'KG', name: 'Kyrgyzstan' }, { code: 'LA', name: 'Laos' }, // ৯১-৯৩
    { code: 'LV', name: 'Latvia' }, { code: 'LB', name: 'Lebanon' }, { code: 'LS', name: 'Lesotho' }, // ৯৪-৯৬
    { code: 'LR', name: 'Liberia' }, { code: 'LY', name: 'Libya' }, { code: 'LI', name: 'Liechtenstein' }, // ৯৭-৯৯
    { code: 'LT', name: 'Lithuania' }, { code: 'LU', name: 'Luxembourg' }, { code: 'MG', name: 'Madagascar' }, // ১০০-১০২
    { code: 'MW', name: 'Malawi' }, { code: 'MY', name: 'Malaysia' }, { code: 'MV', name: 'Maldives' }, // ১০৩-১০৫
    { code: 'ML', name: 'Mali' }, { code: 'MT', name: 'Malta' }, { code: 'MH', name: 'Marshall Islands' }, // ১০৬-১০৮
    { code: 'MR', name: 'Mauritania' }, { code: 'MU', name: 'Mauritius' }, { code: 'MX', name: 'Mexico' }, // ১০৯-১১১
    { code: 'FM', name: 'Micronesia' }, { code: 'MD', name: 'Moldova' }, { code: 'MC', name: 'Monaco' }, // ১১২-১১৪
    { code: 'MN', name: 'Mongolia' }, { code: 'ME', name: 'Montenegro' }, { code: 'MA', name: 'Morocco' }, // ১১৫-১১৭
    { code: 'MZ', name: 'Mozambique' }, { code: 'MM', name: 'Myanmar' }, { code: 'NA', name: 'Namibia' }, // ১১৮-১২০
    { code: 'NR', name: 'Nauru' }, { code: 'NP', name: 'Nepal' }, { code: 'NL', name: 'Netherlands' }, // ১২১-১২৩
    { code: 'NZ', name: 'New Zealand' }, { code: 'NI', name: 'Nicaragua' }, { code: 'NE', name: 'Niger' }, // ১২৪-১২৬
    { code: 'NG', name: 'Nigeria' }, { code: 'MK', name: 'North Macedonia' }, { code: 'NO', name: 'Norway' }, // ১২৭-১২৯
    { code: 'OM', name: 'Oman' }, { code: 'PK', name: 'Pakistan' }, { code: 'PW', name: 'Palau' }, // ১৩০-১৩২
    { code: 'PS', name: 'Palestine' }, { code: 'PA', name: 'Panama' }, { code: 'PG', name: 'Papua New Guinea' }, // ১৩৩-১৩৫
    { code: 'PY', name: 'Paraguay' }, { code: 'PE', name: 'Peru' }, { code: 'PH', name: 'Philippines' }, // ১৩৬-১৩৮
    { code: 'PL', name: 'Poland' }, { code: 'PT', name: 'Portugal' }, { code: 'QA', name: 'Qatar' }, // ۱۳۹-১৪১
    { code: 'RO', name: 'Romania' }, { code: 'RU', name: 'Russia' }, { code: 'RW', name: 'Rwanda' }, // ১৪২-১৪৪
    { code: 'KN', name: 'Saint Kitts and Nevis' }, { code: 'LC', name: 'Saint Lucia' }, // ১৪৫-১৪৬
    { code: 'VC', name: 'Saint Vincent and the Grenadines' }, { code: 'WS', name: 'Samoa' }, // ১৪৭-১৪৮
    { code: 'SM', name: 'San Marino' }, { code: 'ST', name: 'Sao Tome and Principe' }, // ১৪৯-১৫০
    { code: 'SA', name: 'Saudi Arabia' }, { code: 'SN', name: 'Senegal' }, { code: 'RS', name: 'Serbia' }, // ১৫১-১৫৩
    { code: 'SC', name: 'Seychelles' }, { code: 'SL', name: 'Sierra Leone' }, { code: 'SG', name: 'Singapore' }, // ১৫৪-১৫৬
    { code: 'SK', name: 'Slovakia' }, { code: 'SI', name: 'Slovenia' }, { code: 'SB', name: 'Solomon Islands' }, // ১৫৭-১৫৯
    { code: 'SO', name: 'Somalia' }, { code: 'ZA', name: 'South Africa' }, { code: 'SS', name: 'South Sudan' }, // ১৬০-১৬২
    { code: 'ES', name: 'Spain' }, { code: 'LK', name: 'Sri Lanka' }, { code: 'SD', name: 'Sudan' }, // ১৬৩-১৬৫
    { code: 'SR', name: 'Suriname' }, { code: 'SE', name: 'Sweden' }, { code: 'CH', name: 'Switzerland' }, // ১৬৬-১৬৮
    { code: 'SY', name: 'Syria' }, { code: 'TW', name: 'Taiwan' }, { code: 'TJ', name: 'Tajikistan' }, // ১৬৯-১৭১
    { code: 'TZ', name: 'Tanzania' }, { code: 'TH', name: 'Thailand' }, { code: 'TL', name: 'Timor-Leste' }, // ১৭২-১৭৪
    { code: 'TG', name: 'Togo' }, { code: 'TO', name: 'Tonga' }, { code: 'TT', name: 'Trinidad and Tobago' }, // ১৭৫-১৭৭
    { code: 'TN', name: 'Tunisia' }, { code: 'TR', name: 'Turkey' }, { code: 'TM', name: 'Turkmenistan' }, // ১৭৮-১৮০
    { code: 'TV', name: 'Tuvalu' }, { code: 'UG', name: 'Uganda' }, { code: 'UA', name: 'Ukraine' }, // ১৮১-১৮৩
    { code: 'AE', name: 'United Arab Emirates' }, { code: 'GB', name: 'United Kingdom' }, // ১৮৪-১৮৫
    { code: 'US', name: 'United States' }, { code: 'UY', name: 'Uruguay' }, { code: 'UZ', name: 'Uzbekistan' }, // ১৮৬-১৮৮
    { code: 'VU', name: 'Vanuatu' }, { code: 'VA', name: 'Vatican City' }, { code: 'VE', name: 'Venezuela' }, // ১৮৯-১৯১
    { code: 'VN', name: 'Vietnam' }, { code: 'YE', name: 'Yemen' }, { code: 'ZM', name: 'Zambia' }, // ১৯২-১৯৪
    { code: 'ZW', name: 'Zimbabwe' } // ১৯৫
]; // ALL_ISO_COUNTRIES শেষ
const COUNTRY_BN_MAP = { // ১৯৫টি দেশের সম্পূর্ণ বাংলা নাম ম্যাপিং
    AF: 'আফগানিস্তান', AL: 'আলবেনিয়া', DZ: 'আলজেরিয়া', AD: 'অ্যান্ডোরা', AO: 'অ্যাঙ্গোলা', AG: 'অ্যান্টিগুয়া ও বারবুডা', // ১-৬
    AR: 'আর্জেন্টিনা', AM: 'আর্মেনিয়া', AU: 'অস্ট্রেলিয়া', AT: 'অস্ট্রিয়া', AZ: 'আজারবাইজান', BS: 'বাহামা', // ৭-১২
    BH: 'বাহরাইন', BD: 'বাংলাদেশ', BB: 'বার্বাডোস', BY: 'বেলারুশ', BE: 'বেলজিয়াম', BZ: 'বেলিজ', // ১৩-১৮
    BJ: 'বেনিন', BT: 'ভুটান', BO: 'বলিভিয়া', BA: 'বসনিয়া ও হার্জেগোভিনা', BW: 'বতসোয়ানা', BR: 'ব্রাজিল', // ১৯-২৪
    BN: 'ব্রুনাই', BG: 'বুলগেরিয়া', BF: 'বুর্কিনা ফাসো', BI: 'বুরুন্ডি', CV: 'কাবু ভের্দে', KH: 'কম্বোডিয়া', // ২৫-৩০
    CM: 'ক্যামেরুন', CA: 'কানাডা', CF: 'মধ্য আফ্রিকান প্রজাতন্ত্র', TD: 'চাদ', CL: 'চিলি', CN: 'চীন', // ৩১-৩৬
    CO: 'কলম্বিয়া', KM: 'কোমোরোস', CG: 'কঙ্গো', CR: 'কোস্টারিকা', HR: 'ক্রোয়েশিয়া', CU: 'কিউবা', // ৩৭-৪২
    CY: 'সাইপ্রাস', CZ: 'চেকিয়া', CD: 'ডিআর কঙ্গো', DK: 'ডেনমার্ক', DJ: 'জিবুতি', DM: 'ডোমিনিকা', // ৪৩-৪৮
    DO: 'ডোমিনিকান প্রজাতন্ত্র', EC: 'ইকুয়েডর', EG: 'মিশর', SV: 'এল সালভাদোর', GQ: 'বিষুবীয় গিনি', ER: 'ইরিত্রিয়া', // ৪৯-৫৪
    EE: 'এস্তোনিয়া', SZ: 'ইসোয়াতিনি', ET: 'ইথিওপিয়া', FJ: 'ফিজি', FI: 'ফিনল্যান্ড', FR: 'ফ্রান্স', // ৫৫-৬০
    GA: 'গ্যাবন', GM: 'গাম্বিয়া', GE: 'জর্জিয়া', DE: 'জার্মানি', GH: 'ঘানা', GR: 'গ্রিস', // ৬১-৬৬
    GD: 'গ্রেনাডা', GT: 'গুয়াতেমালা', GN: 'গিনি', GW: 'গিনি-বিসাউ', GY: 'গায়ানা', HT: 'হাইতি', // ৬৭-৭২
    HN: 'হন্ডুরাস', HU: 'হাঙ্গেরি', IS: 'আইসল্যান্ড', IN: 'ভারত', ID: 'ইন্দোনেশিয়া', IR: 'ইরান', // ৭৩-৭৮
    IQ: 'ইরাক', IE: 'আয়ারল্যান্ড', IL: 'ইসরায়েল', IT: 'ইতালি', JM: 'জ্যামাইকা', JP: 'জাপান', // ৭৯-৮৪
    JO: 'জর্ডান', KZ: 'কাজাখস্তান', KE: 'কেনিয়া', KI: 'কিরিবাতি', KP: 'উত্তর কোরিয়া', KR: 'দক্ষিণ কোরিয়া', // ৮৫-৯০
    KW: 'কুয়েত', KG: 'কিরগিজস্তান', LA: 'লাওস', LV: 'লাটভিয়া', LB: 'লেবানন', LS: 'লেসোথো', // ৯১-৯৬
    LR: 'লাইবেরিয়া', LY: 'লিবিয়া', LI: 'লিশটেনস্টাইন', LT: 'লিথুয়ানিয়া', LU: 'লুক্সেমবার্গ', MG: 'মাদাগাস্কার', // ৯৭-১০২
    MW: 'মালাউই', MY: 'মালয়েশিয়া', MV: 'মালদ্বীপ', ML: 'মালি', MT: 'মাল্টা', MH: 'মার্শাল দ্বীপপুঞ্জ', // ১০৩-১০৮
    MR: 'মৌরিতানিয়া', MU: 'মরিশাস', MX: 'মেক্সিকো', FM: 'মাইক্রোনেশিয়া', MD: 'মলদোভা', MC: 'মোনাকো', // ১০৯-১১৪
    MN: 'মঙ্গোলিয়া', ME: 'মন্টিনিগ্রো', MA: 'মরক্কো', MZ: 'মোজাম্বিক', MM: 'মিয়ানমার', NA: 'নামিবিয়া', // ১১৫-১২০
    NR: 'নাউরু', NP: 'নেপাল', NL: 'নেদারল্যান্ডস', NZ: 'নিউজিল্যান্ড', NI: 'নিকারাগুয়া', NE: 'নাইজার', // ১২১-১২৬
    NG: 'নাইজেরিয়া', MK: 'উত্তর মেসিডোনিয়া', NO: 'নরওয়ে', OM: 'ওমান', PK: 'পাকিস্তান', PW: 'পালাউ', // ১২৭-১৩২
    PS: 'ফিলিস্তিন', PA: 'পানামা', PG: 'পাপুয়া নিউ গিনি', PY: 'প্যারাগুয়ে', PE: 'পেরু', PH: 'ফিলিপাইন', // ১৩৩-১৩৮
    PL: 'পোল্যান্ড', PT: 'পর্তুগাল', QA: 'কাতার', RO: 'রোমানিয়া', RU: 'রাশিয়া', RW: 'রুয়ান্ডা', // ۱۳۹-১৪৪
    KN: 'সেন্ট কিটস ও নেভিস', LC: 'সেন্ট লুসিয়া', VC: 'সেন্ট ভিনসেন্ট ও গ্রেনাডাইনস', WS: 'সামোয়া', SM: 'সান মারিনো', ST: 'সাও তোমে ও প্রিন্সিপে', // ১৪৫-১৫০
    SA: 'সৌদি আরব', SN: 'সেনেগাল', RS: 'সার্বিয়া', SC: 'সেশেলস', SL: 'সিয়েরা লিওন', SG: 'সিঙ্গাপুর', // ১৫১-১৫৬
    SK: 'স্লোভাকিয়া', SI: 'স্লোভেনিয়া', SB: 'সলোমন দ্বীপপুঞ্জ', SO: 'সোমালিয়া', ZA: 'দক্ষিণ আফ্রিকা', SS: 'দক্ষিণ সুদান', // ১৫৭-১৬২
    ES: 'স্পেন', LK: 'শ্রীলঙ্কা', SD: 'সুদান', SR: 'সুরিনাম', SE: 'সুইডেন', CH: 'সুইজারল্যান্ড', // ১৬৩-১৬৮
    SY: 'সিরিয়া', TW: 'তাইওয়ান', TJ: 'তাজিকিস্তান', TZ: 'তানজানিয়া', TH: 'থাইল্যান্ড', TL: 'তিমোর-লেস্তে', // ১৬৯-১৭৪
    TG: 'টোগো', TO: 'টোঙ্গা', TT: 'ত্রিনিদাদ ও টোবাগো', TN: 'তিউনিসিয়া', TR: 'তুরস্ক', TM: 'তুর্কমেনিস্তান', // ১৭৫-১৮০
    TV: 'টুভালু', UG: 'উগান্ডা', UA: 'ইউক্রেন', AE: 'সংযুক্ত আরব আমিরাত', GB: 'যুক্তরাজ্য', US: 'যুক্তরাষ্ট্র', // ১৮১-১৮৬
    UY: 'উরুগুয়ে', UZ: 'উজবেকিস্তান', VU: 'ভানুয়াতু', VA: 'ভ্যাটিকান সিটি', VE: 'ভেনেজুয়েলা', VN: 'ভিয়েতনাম', // ১৮৭-১৯২
    YE: 'ইয়েমেন', ZM: 'জাম্বিয়া', ZW: 'জিম্বাবুয়ে' // ১৯৩-১৯৫
}; // COUNTRY_BN_MAP শেষ
const COUNTRY_NAME_BN_MAP = Object.fromEntries( // দেশের ইংরেজি নাম থেকেও বাংলা নাম পাওয়ার ব্যাকআপ ম্যাপ
    ALL_ISO_COUNTRIES.map(c => [c.name.toLowerCase(), COUNTRY_BN_MAP[c.code] || c.name]) // নাম -> বাংলা
); // COUNTRY_NAME_BN_MAP শেষ
const BD_DISTRICT_BN_MAP = { // বাংলাদেশের ৬৪ জেলার বাংলা নাম ব্যাকআপ ম্যাপ
    'Bagerhat': 'বাগেরহাট', 'Bandarban': 'বান্দরবান', 'Barguna': 'বরগুনা', 'Barishal': 'বরিশাল', 'Barisal': 'বরিশাল', // ১-৫
    'Bhola': 'ভোলা', 'Bogura': 'বগুড়া', 'Bogra': 'বগুড়া', 'Brahmanbaria': 'ব্রাহ্মণবাড়িয়া', 'Chandpur': 'চাঁদপুর', // ৬-১০
    'Chapainawabganj': 'চাঁপাইনবাবগঞ্জ', 'Chattogram': 'চট্টগ্রাম', 'Chittagong': 'চট্টগ্রাম', 'Chuadanga': 'চুয়াডাঙ্গা', // ১১-১৪
    "Cox's Bazar": 'কক্সবাজার', 'Cumilla': 'কুমিল্লা', 'Comilla': 'কুমিল্লা', 'Dhaka': 'ঢাকা', 'Dinajpur': 'দিনাজপুর', // ১৫-১৯
    'Faridpur': 'ফরিদপুর', 'Feni': 'ফেনী', 'Gaibandha': 'গাইবান্ধা', 'Gazipur': 'গাজীপুর', 'Gopalganj': 'গোপালগঞ্জ', // ২০-২৪
    'Habiganj': 'হবিগঞ্জ', 'Jamalpur': 'জামালপুর', 'Jashore': 'যশোর', 'Jessore': 'যশোর', 'Jhalokathi': 'ঝালকাঠি', // ২৫-২৯
    'Jhenaidah': 'ঝিনাইদহ', 'Joypurhat': 'জয়পুরহাট', 'Khagrachhari': 'খাগড়াছড়ি', 'Khulna': 'খুলনা', 'Kishoreganj': 'কিশোরগঞ্জ', // ৩০-৩৪
    'Kurigram': 'কুড়িগ্রাম', 'Kushtia': 'কুষ্টিয়া', 'Lakshmipur': 'লক্ষ্মীপুর', 'Lalmonirhat': 'লালমনিরহাট', 'Madaripur': 'মাদারীপুর', // ৩৫-৩৯
    'Magura': 'মাগুরা', 'Manikganj': 'মানিকগঞ্জ', 'Meherpur': 'মেহেরপুর', 'Moulvibazar': 'মৌলভীবাজার', 'Munshiganj': 'মুন্সীগঞ্জ', // ৪০-৪৪
    'Mymensingh': 'ময়মনসিংহ', 'Naogaon': 'নওগাঁ', 'Narail': 'নড়াইল', 'Narayanganj': 'নারায়ণগঞ্জ', 'Narsingdi': 'নরসিংদী', // ৪৫-৪৯
    'Natore': 'নাটোর', 'Netrokona': 'নেত্রকোণা', 'Nilphamari': 'নীলফামারী', 'Noakhali': 'নোয়াখালী', 'Pabna': 'পাবনা', // ৫০-৫৪
    'Panchagarh': 'পঞ্চগড়', 'Patuakhali': 'পটুয়াখালী', 'Pirojpur': 'পিরোজপুর', 'Rajbari': 'রাজবাড়ী', 'Rajshahi': 'রাজশাহী', // ৫৫-৫৯
    'Rangamati': 'রাঙ্গামাটি', 'Rangpur': 'রংপুর', 'Satkhira': 'সাতক্ষীরা', 'Shariatpur': 'শরীয়তপুর', 'Sherpur': 'শেরপুর', // ৬০-৬৪
    'Sirajganj': 'সিরাজগঞ্জ', 'Sunamganj': 'সুনামগঞ্জ', 'Sylhet': 'সিলেট', 'Tangail': 'টাঙ্গাইল', 'Thakurgaon': 'ঠাকুরগাঁও' // ৬৫-৬৯
}; // BD_DISTRICT_BN_MAP শেষ
const BD_UPAZILA_BN_MAP = { // সাধারণ থানা/উপজেলার বাংলা ব্যাকআপ ম্যাপ
    'Dhaka Sadar / Metro': 'ঢাকা সদর / মেট্রো', 'Dhamrai': 'ধামরাই', 'Dohar': 'দোহার', 'Keraniganj': 'কেরানীগঞ্জ', 'Nawabganj': 'নবাবগঞ্জ', 'Savar': 'সাভার', // ঢাকা
    'Chattogram Metro / Sadar': 'চট্টগ্রাম মেট্রো / সদর', 'Anwara': 'আনোয়ারা', 'Banshkhali': 'বাঁশখালী', 'Mirsharai': 'মীরসরাই', 'Patiya': 'পটিয়া', 'Sitakunda': 'সীতাকুণ্ড', // চট্টগ্রাম
    'Sylhet Sadar': 'সিলেট সদর', 'Beanibazar': 'বিয়ানীবাজার', 'Bishwanath': 'বিশ্বনাথ', 'Golapganj': 'গোলাপগঞ্জ', 'Zakiganj': 'জকিগঞ্জ', // সিলেট
    'Rajshahi Sadar': 'রাজশাহী সদর', 'Boalia': 'বোয়ালিয়া', 'Paba': 'পবা', 'Godagari': 'গোদাগাড়ী', 'Bagmara': 'বাগমারা', // রাজশাহী
    'Khulna Sadar': 'খুলনা সদর', 'Daulatpur': 'দৌলতপুর', 'Sonadanga': 'সোনাডাঙ্গা', 'Rupsha': 'রূপসা', 'Dighalia': 'দিঘলিয়া', // খুলনা
    'Barishal Sadar': 'বরিশাল সদর', 'Bakerganj': 'বাকেরগঞ্জ', 'Babuganj': 'বাবুগঞ্জ', 'Mehendiganj': 'মেহেন্দিগঞ্জ', // বরিশাল
    'Rangpur Sadar': 'রংপুর সদর', 'Badarganj': 'বদরগঞ্জ', 'Kaunia': 'কাউনিয়া', 'Mithapukur': 'মিঠাপুকুর', // রংপুর
    'Mymensingh Sadar': 'ময়মনসিংহ সদর', 'Muktagacha': 'মুক্তাগাছা', 'Phulpur': 'ফুলপুর', 'Trishal': 'ত্রিশাল' // ময়মনসিংহ
}; // BD_UPAZILA_BN_MAP শেষ
const FALLBACK_BD_LOCATIONS = [ // অফলাইন ব্যাকআপ জেলা ও উপজেলা
    { id: '1', nameEn: 'Dhaka', nameBn: 'ঢাকা', upazilas: ['Dhaka Sadar / Metro', 'Dhamrai', 'Dohar', 'Keraniganj', 'Nawabganj', 'Savar'] }, // ঢাকা
    { id: '2', nameEn: 'Chattogram', nameBn: 'চট্টগ্রাম', upazilas: ['Chattogram Metro / Sadar', 'Anwara', 'Banshkhali', 'Mirsharai', 'Patiya', 'Sitakunda'] }, // চট্টগ্রাম
    { id: '3', nameEn: 'Sylhet', nameBn: 'সিলেট', upazilas: ['Sylhet Sadar', 'Beanibazar', 'Bishwanath', 'Golapganj', 'Zakiganj'] }, // সিলেট
    { id: '4', nameEn: 'Rajshahi', nameBn: 'রাজশাহী', upazilas: ['Rajshahi Sadar', 'Boalia', 'Paba', 'Godagari', 'Bagmara'] }, // রাজশাহী
    { id: '5', nameEn: 'Khulna', nameBn: 'খুলনা', upazilas: ['Khulna Sadar', 'Daulatpur', 'Sonadanga', 'Rupsha', 'Dighalia'] }, // খুলনা
    { id: '6', nameEn: 'Barishal', nameBn: 'বরিশাল', upazilas: ['Barishal Sadar', 'Bakerganj', 'Babuganj', 'Mehendiganj'] }, // বরিশাল
    { id: '7', nameEn: 'Rangpur', nameBn: 'রংপুর', upazilas: ['Rangpur Sadar', 'Badarganj', 'Kaunia', 'Mithapukur'] }, // রংপুর
    { id: '8', nameEn: 'Mymensingh', nameBn: 'ময়মনসিংহ', upazilas: ['Mymensingh Sadar', 'Muktagacha', 'Phulpur', 'Trishal'] } // ময়মনসিংহ
]; // FALLBACK_BD_LOCATIONS শেষ
let currentLang = 'en'; // বর্তমান ভাষা ('en' বা 'bn')
let currentCategory = 'all'; // নির্বাচিত ক্যাটাগরি
let cart = []; // কার্টের পণ্য তালিকা
let directCheckoutItem = null; // Buy Now থেকে আসা একক পণ্য
let isSubmittingOrder = false; // ডাবল সাবমিট প্রতিরোধ লক
let selectedPaymentMethod = 'cod'; // ডিফল্ট পেমেন্ট মেথড
let geoInitialized = false; // লোকেশন ড্রপডাউন ইনিশিয়ালাইজ ফ্ল্যাগ
let onlineCountries = ALL_ISO_COUNTRIES.map(c => ({ ...c })); // লাইভ/ব্যাকআপ দেশ তালিকা
let bdDistrictsCache = null; // BD জেলার ক্যাশ
let bdUpazilasCache = null; // BD উপজেলার ক্যাশ
let bdUnionsCache = null; // BD ইউনিয়নের ক্যাশ
const stateCitiesCache = new Map(); // বিদেশের শহর ক্যাশ
const translations = { // ইংরেজি ও বাংলা অনুবাদ ডিকশনারি
    en: { // ইংরেজি অনুবাদ
        logoHtml: 'Talukder <span>Business Point</span>', searchPlaceholder: "Search products...", cartLabel: "Cart", // হেডার
        heroTitle: "All Products at Your Fingertips", heroSubtitle: "Quality electronics, office supplies, and more at wholesale prices.", // হিরো
        catAll: "All", catElectronics: "Electronics", catOffice: "Office Supplies", catFashion: "Fashion", // ক্যাটাগরি
        codeLabel: "Product ID", buyNow: "Buy Now", addToCart: "Add to Cart", removeItem: "Remove", removeItemAria: "Remove item from cart", // কার্ড ও কার্ট
        cartDrawerTitle: "Your Cart", totalLabel: "Total:", checkoutBtn: "Confirm Order", emptyCart: "Your cart is empty!", // কার্ট
        orderConfirmedPrefix: "Ordered IDs", orderEmailsSent: "Order submitted successfully!", // সফল মেসেজ
        orderFailed: "Could not send order. Please check your connection or Web App URL and retry.", sendingOrder: "Sending...", // ব্যর্থ মেসেজ
        currency: "BDT ", footerDesc: "A business products marketplace.", footerLinksTitle: "Useful Links", // ফুটার
        linkHome: "Home", linkAllProducts: "All Products", linkAbout: "About", footerCatTitle: "Categories", // ফুটার লিংক
        footerContactTitle: "Contact Us", contactLocation: "Dhaka, Bangladesh", footerCopyright: "© Talukder Business Point. All rights reserved.", // কপিরাইট
        checkoutModalTitle: "Delivery Details", checkoutSummaryPrefix: "Items:", labelCustomerName: "Name", // চেকআউট
        placeholderName: "Rahim Uddin", labelCustomerPhone: "Phone Number", placeholderPhone: "017XXXXXXXX", // ফোন
        labelCustomerEmail: "Email", placeholderEmail: "customer@example.com", labelCustomerCountry: "Country", // ইমেইল ও দেশ
        selectCountryPlaceholder: "Select Country", labelCustomerDistrict: "District", selectDistrictPlaceholder: "Select District", // জেলা
        labelCustomerUpazila: "Upazila / Thana", selectUpazilaPlaceholder: "Select Upazila / Thana", labelCustomerUnion: "Union / Area", // উপজেলা/ইউনিয়ন
        selectUnionPlaceholder: "Select Union (optional)", manualUnionOption: "Other / Write in Address", loadingText: "Loading...", // অপশন
        labelDeliveryMethod: "Delivery Method", delLabelHome: "Home Delivery", delDescHome: "Doorstep delivery", // ডেলিভারি
        labelSubtotal: "Subtotal", labelDeliveryCharge: "Home Delivery", labelGrandTotal: "Total Payable", // হিসাব
        labelPaymentMethod: "Payment Method", payLabelNagad: "Nagad", payLabelRocket: "Rocket", payLabelBkash: "bKash", payLabelCod: "Cash on Delivery", // পেমেন্ট
        merchantLabel: "Personal / Merchant Number", labelSenderPhone: "Sender Number", placeholderSenderPhone: "017XXXXXXXX", // প্রেরক
        labelTrxId: "Transaction ID (TrxID)", placeholderTrxId: "8N7A6D5EE7M", // TrxID
        paymentMissingFields: "Please enter both Sender Number and Transaction ID (TrxID).", // ভ্যালিডেশন
        agreeTermsText: "I have read and agree to the website terms and conditions", // শর্তাবলি
        labelCustomerAddress: "Delivery Address", placeholderAddress: "House, Road, Area, City", labelOrderNotes: "Order notes (optional)", // ঠিকানা
        placeholderOrderNotes: "Special delivery instructions", submitOrderBtn: "Send Order" // সাবমিট
    },
    bn: { // বাংলা অনুবাদ
        logoHtml: 'তালুকদার <span>বিজনেস পয়েন্ট</span>', searchPlaceholder: "পণ্য খুঁজুন...", cartLabel: "কার্ট", // হেডার
        heroTitle: "সকল পণ্য আপনার হাতের মুঠোয়", heroSubtitle: "পাইকারি দামে মানসম্মত ইলেকট্রনিক্স, অফিস সামগ্রী এবং আরও অনেক কিছু।", // হিরো
        catAll: "সবগুলো", catElectronics: "ইলেকট্রনিক্স", catOffice: "অফিস সামগ্রী", catFashion: "ফ্যাশন", // ক্যাটাগরি
        codeLabel: "প্রোডাক্ট আইডি", buyNow: "এখনই কিনুন", addToCart: "কার্টে যোগ করুন", removeItem: "বাদ দিন", removeItemAria: "কার্ট থেকে পণ্যটি বাদ দিন", // কার্ড ও কার্ট
        cartDrawerTitle: "আপনার কার্ট", totalLabel: "মোট:", checkoutBtn: "অর্ডার কনফার্ম করুন", emptyCart: "আপনার কার্টটি খালি!", // কার্ট
        orderConfirmedPrefix: "অর্ডারকৃত আইডি", orderEmailsSent: "আপনার অর্ডার সফলভাবে পাঠানো হয়েছে!", // সফল মেসেজ
        orderFailed: "অর্ডার পাঠানো যায়নি। ইন্টারনেট বা Web App URL যাচাই করে আবার চেষ্টা করুন।", sendingOrder: "পাঠানো হচ্ছে...", // ব্যর্থ মেসেজ
        currency: "৳", footerDesc: "ব্যবসায়িক পণ্যের অনলাইন মার্কেটপ্লেস।", footerLinksTitle: "প্রয়োজনীয় লিংক", // ফুটার
        linkHome: "হোম", linkAllProducts: "সব পণ্য", linkAbout: "পরিচিতি", footerCatTitle: "ক্যাটাগরি", // ফুটার লিংক
        footerContactTitle: "যোগাযোগ", contactLocation: "ঢাকা, বাংলাদেশ", footerCopyright: "© তালুকদার বিজনেস পয়েন্ট। সর্বস্বত্ব সংরক্ষিত।", // কপিরাইট
        checkoutModalTitle: "ডেলিভারির তথ্য", checkoutSummaryPrefix: "মোট আইটেম:", labelCustomerName: "নাম", // চেকআউট
        placeholderName: "রহিম উদ্দিন", labelCustomerPhone: "ফোন নম্বর", placeholderPhone: "017XXXXXXXX", // ফোন
        labelCustomerEmail: "ইমেইল", placeholderEmail: "customer@example.com", labelCustomerCountry: "কান্ট্রি / দেশ", // ইমেইল ও দেশ
        selectCountryPlaceholder: "দেশ নির্বাচন করুন", labelCustomerDistrict: "জেলা", selectDistrictPlaceholder: "জেলা নির্বাচন করুন", // জেলা
        labelCustomerUpazila: "উপজেলা / থানা", selectUpazilaPlaceholder: "উপজেলা / থানা নির্বাচন করুন", labelCustomerUnion: "ইউনিয়ন / এলাকা", // উপজেলা/ইউনিয়ন
        selectUnionPlaceholder: "ইউনিয়ন নির্বাচন করুন (ঐচ্ছিক)", manualUnionOption: "অন্যান্য / ঠিকানায় লিখুন", loadingText: "লোড হচ্ছে...", // অপশন
        labelDeliveryMethod: "ডেলিভারি মেথড", delLabelHome: "হোম ডেলিভারী", delDescHome: "দোরগোড়ায় ডেলিভারী", // ডেলিভারি
        labelSubtotal: "পণ্যের মোট মূল্য", labelDeliveryCharge: "হোম ডেলিভারী চার্জ", labelGrandTotal: "সর্বমোট পরিশোধযোগ্য", // হিসাব
        labelPaymentMethod: "পেমেন্ট মেথড", payLabelNagad: "নগদ (Nagad)", payLabelRocket: "রকেট (Rocket)", payLabelBkash: "বিকাশ (bKash)", payLabelCod: "ক্যাশ অন ডেলিভারী", // পেমেন্ট
        merchantLabel: "পার্সোনাল / মার্চেন্ট নম্বর", labelSenderPhone: "যে নম্বর থেকে টাকা পাঠিয়েছেন", placeholderSenderPhone: "017XXXXXXXX", // প্রেরক
        labelTrxId: "ট্রানজেকশন আইডি (TrxID)", placeholderTrxId: "8N7A6D5EE7M", // TrxID
        paymentMissingFields: "অনুগ্রহ করে প্রেরকের নম্বর এবং ট্রানজেকশন আইডি (TrxID) লিখুন।", // ভ্যালিডেশন
        agreeTermsText: "আমি ওয়েবসাইটের শর্তাবলি পড়েছি এবং সম্মত আছি", // শর্তাবলি
        labelCustomerAddress: "ডেলিভারি অ্যাড্রেস", placeholderAddress: "বাড়ি, রোড, এলাকা, শহর", labelOrderNotes: "অর্ডার নোট (ঐচ্ছিক)", // ঠিকানা
        placeholderOrderNotes: "ডেলিভারি সংক্রান্ত কোনো বিশেষ নির্দেশনা", submitOrderBtn: "অর্ডার পাঠান" // সাবমিট
    }
}; // translations শেষ
const products = [ // ইউনিক code-সহ পণ্য তালিকা
    { id: 1, code: "TBP-EL-001", nameEn: "Wireless Barcode Scanner", nameBn: "ওয়্যারলেস বারকোড স্ক্যানার", category: "electronics", price: 3500, image: "images/Wireless%20Barcode%20Scanner.jpg", descEn: "Fast wireless barcode scanning for retail counters, warehouses, and inventory checks.", descBn: "রিটেইল কাউন্টার, গুদাম এবং ইনভেন্টরি যাচাইয়ের জন্য দ্রুত ওয়্যারলেস বারকোড স্ক্যানার।" }, // পণ্য ১
    { id: 2, code: "TBP-EL-002", nameEn: "Thermal Receipt Printer", nameBn: "থার্মাল রিসিপ্ট প্রিন্টার", category: "electronics", price: 5500, image: "images/Thermal%20Receipt%20Printer.jpg", descEn: "Ink-free high-speed thermal billing printer suitable for shops, cafes, and POS desks.", descBn: "দোকান, ক্যাফে ও পস ডেস্কের জন্য কালি ছাড়াই দ্রুতগতির থার্মাল রিসিপ্ট প্রিন্টার।" }, // পণ্য ২
    { id: 3, code: "TBP-OF-003", nameEn: "Executive Office Chair", nameBn: "এক্সিকিউটিভ অফিস চেয়ার", category: "office", price: 9000, image: "images/Executive%20Office%20Chair.jpg", descEn: "Ergonomic seating with lumbar support, height adjustment, and smooth rolling casters.", descBn: "কোমরের সাপোর্ট, উচ্চতা নিয়ন্ত্রণ ও মসৃণ চাকার সুবিধাযুক্ত আরামদায়ক অফিস চেয়ার।" }, // পণ্য ৩
    { id: 4, code: "TBP-OF-004", nameEn: "A4 Paper Bundle (5 Reams)", nameBn: "A4 পেপার বান্ডেল (৫ রিম)", category: "office", price: 2200, image: "images/A4%20Paper%20Bundle%20%20A4.jpg", descEn: "Smooth 5-ream A4 copy paper pack for laser printers, inkjet printers, and office documents.", descBn: "লেজার ও ইনকজেট প্রিন্টার এবং অফিসের নথির জন্য ৫ রিমের মসৃণ A4 পেপার বান্ডেল।" }, // পণ্য ৪
    { id: 5, code: "TBP-FA-005", nameEn: "Corporate Polo Shirt", nameBn: "কর্পোরেট পোলো শার্ট", category: "fashion", price: 1200, image: "images/corporate%20polo%20shirt.jpg", descEn: "Breathable team uniform polo shirt designed for daily office wear and brand events.", descBn: "প্রতিদিনের অফিস ও ব্র্যান্ড ইভেন্টের জন্য আরামদায়ক কর্পোরেট পোলো শার্ট।" }, // পণ্য ৫
    { id: 6, code: "TBP-FA-006", nameEn: "Leather Business Bag", nameBn: "লেদার বিজনেস ব্যাগ", category: "fashion", price: 4500, image: "images/Leather%20Business%20Bag.jpg", descEn: "Structured business bag with padded compartments for laptops, files, and chargers.", descBn: "ল্যাপটপ, ফাইল ও চার্জার গুছিয়ে রাখার জন্য মজবুত লেদার বিজনেস ব্যাগ।" }, // পণ্য ৬
    { id: 7, code: "TBP-EL-007", nameEn: "Photocopy Machine", nameBn: "ফটোকপি মেশিন", category: "electronics", price: 145000, image: "images/photo%20copy%20machine.jpg", descEn: "High-performance photocopy machine designed for fast, clear, and efficient document copying, printing, and scanning.", descBn: "অফিস ও ব্যবসা প্রতিষ্ঠানের জন্য দ্রুত, স্পষ্ট ও উন্নতমানের ডকুমেন্ট ফটোকপি, প্রিন্ট ও স্ক্যান করার উপযোগী মেশিন।" } // পণ্য ৭
]; // products শেষ
const countrySelect = document.getElementById('customerCountry'); // দেশ সিলেক্ট
const districtSelect = document.getElementById('customerDistrict'); // জেলা সিলেক্ট
const upazilaSelect = document.getElementById('customerUpazila'); // উপজেলা সিলেক্ট
const unionSelect = document.getElementById('customerUnion'); // ইউনিয়ন সিলেক্ট
function cleanDisplayText(text) { // অদৃশ্য চিহ্ন পরিষ্কার ও ASCII নর্ম্যালাইজ
    const base = String(text || '').normalize('NFC').replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200D\uFEFF]/g, '').trim(); // মূল টেক্সট
    if (/[\u0980-\u09FF]/.test(base)) return base; // বাংলা থাকলে অপরিবর্তিত
    return base.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // ডায়াক্রিটিক অপসারণ
} // cleanDisplayText শেষ
function getCountryLabel(country) { // ভাষা অনুযায়ী দেশের নাম
    const code = String(country.code || '').toUpperCase(); // ISO কোড
    const rawName = String(country.name || '').trim(); // ইংরেজি নাম
    if (currentLang !== 'bn') return rawName; // ইংরেজি হলে মূল নাম
    return COUNTRY_BN_MAP[code] || COUNTRY_NAME_BN_MAP[rawName.toLowerCase()] || rawName; // বাংলা নাম
} // getCountryLabel শেষ
function getDistrictLabel(district) { // ভাষা অনুযায়ী জেলার নাম
    const cleanName = String(district.name || '').trim(); // জেলার নাম
    if (currentLang !== 'bn') return cleanName; // ইংরেজি হলে মূল নাম
    return district.bn_name || BD_DISTRICT_BN_MAP[cleanName] || cleanName; // বাংলা নাম
} // getDistrictLabel শেষ
function getUpazilaLabel(upazila) { // ভাষা অনুযায়ী থানা/উপজেলার নাম
    const cleanName = String(upazila.name || '').trim(); // উপজেলার নাম
    if (currentLang !== 'bn') return cleanName; // ইংরেজি হলে মূল নাম
    return upazila.bn_name || BD_UPAZILA_BN_MAP[cleanName] || cleanName; // বাংলা নাম
} // getUpazilaLabel শেষ
function getUnionLabel(union) { // ভাষা অনুযায়ী ইউনিয়নের নাম
    const cleanName = String(union.name || '').trim(); // ইউনিয়নের নাম
    if (currentLang !== 'bn') return cleanName; // ইংরেজি হলে মূল নাম
    return union.bn_name || cleanName; // বাংলা নাম
} // getUnionLabel শেষ
function getCheckoutItems() { return directCheckoutItem ? [directCheckoutItem] : cart; } // চেকআউট আইটেম
function calculateCheckoutTotal(items) { return items.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 0), 0); } // সাবটোটাল
function extractTableRows(json, keyName) { // JSON থেকে রেকর্ড অ্যারে বের করে
    if (Array.isArray(json)) { const tableObj = json.find(entry => entry && entry.type === 'table' && Array.isArray(entry.data)); return tableObj ? tableObj.data : json; } // অ্যারে
    if (json && typeof json === 'object') return Array.isArray(json[keyName]) ? json[keyName] : (Array.isArray(json.data) ? json.data : []); // অবজেক্ট
    return []; // খালি অ্যারে
} // extractTableRows শেষ
function updateDeliveryAndTotalUI() { // ডেলিভারি ফি ও সর্বমোট আপডেট
    const fee = Number(HOME_DELIVERY_FEE) || 0; // হোম ডেলিভারি ফি
    const feeBadge = document.getElementById('delFeeHome'); // ব্যাজ
    if (feeBadge) feeBadge.textContent = `${fee.toLocaleString()}৳`; // ব্যাজে মান
    const items = getCheckoutItems(); // আইটেম
    const subtotal = calculateCheckoutTotal(items); // সাবটোটাল
    const deliveryFee = items.length > 0 ? fee : 0; // ডেলিভারি চার্জ
    const grandTotal = subtotal + deliveryFee; // সর্বমোট
    const subEl = document.getElementById('summarySubtotal'); // সাবটোটাল এলিমেন্ট
    const delEl = document.getElementById('summaryDeliveryFee'); // ডেলিভারি এলিমেন্ট
    const grandEl = document.getElementById('summaryGrandTotal'); // গ্র্যান্ড টোটাল
    if (subEl) subEl.textContent = `${subtotal.toLocaleString()}৳`; // সেট
    if (delEl) delEl.textContent = `${deliveryFee.toLocaleString()}৳`; // সেট
    if (grandEl) grandEl.textContent = `${grandTotal.toLocaleString()}৳`; // সেট
    updatePaymentUI(grandTotal); // পেমেন্ট আপডেট
} // updateDeliveryAndTotalUI শেষ
function getPaymentMethodLabel(method, lang) { // পেমেন্ট লেবেল
    const dict = translations[lang] || translations.en; // ডিকশনারি
    if (method === 'bkash') return dict.payLabelBkash; // বিকাশ
    if (method === 'rocket') return dict.payLabelRocket; // রকেট
    if (method === 'nagad') return dict.payLabelNagad; // নগদ
    return dict.payLabelCod; // COD
} // getPaymentMethodLabel শেষ
function applyPaymentLogos() { // পেমেন্ট লোগো সেট/রিমুভ
    const map = { cod: 'logoImgCod', nagad: 'logoImgNagad', rocket: 'logoImgRocket', bkash: 'logoImgBkash' }; // ID ম্যাপ
    Object.entries(map).forEach(([method, id]) => { const img = document.getElementById(id); const url = (PAYMENT_CONFIG[method]?.logoUrl || '').trim(); if (!img) return; if (url) img.src = url; else img.removeAttribute('src'); }); // লুপ
} // applyPaymentLogos শেষ
function updatePaymentUI(totalAmount = null) { // সক্রিয় পেমেন্ট প্যানেল আপডেট
    applyPaymentLogos(); // লোগো
    const t = translations[currentLang]; // অনুবাদ
    const items = getCheckoutItems(); // আইটেম
    const total = totalAmount !== null ? totalAmount : (calculateCheckoutTotal(items) + (items.length > 0 ? (Number(HOME_DELIVERY_FEE) || 0) : 0)); // মোট
    document.querySelectorAll('.payment-item').forEach(item => { // প্রতিটি কার্ড
        const method = item.dataset.method || 'cod'; // মেথড
        const cfg = PAYMENT_CONFIG[method] || PAYMENT_CONFIG.cod; // কনফিগ
        const isSelected = method === selectedPaymentMethod; // সিলেক্টেড
        item.classList.toggle('active', isSelected); // ক্লাস
        const radio = item.querySelector('input[type="radio"]'); // রেডিও
        if (radio) radio.checked = isSelected; // সিঙ্ক
        const instEl = item.querySelector('[data-role="instruction"]'); // নির্দেশনা
        const merchantLabelEl = item.querySelector('[data-role="merchantLabel"]'); // লেবেল
        const merchantNumEl = item.querySelector('[data-role="merchantNumber"]'); // নম্বর
        const senderLabelEl = item.querySelector('[data-role="senderLabel"]'); // প্রেরক লেবেল
        const trxLabelEl = item.querySelector('[data-role="trxLabel"]'); // TrxID লেবেল
        const senderInput = item.querySelector('.payment-sender-input'); // প্রেরক ইনপুট
        const trxInput = item.querySelector('.payment-trx-input'); // TrxID ইনপুট
        const methodName = getPaymentMethodLabel(method, currentLang); // নাম
        if (instEl) instEl.textContent = cfg.type === 'cod' ? (currentLang === 'bn' ? `পণ্য হাতে পাওয়ার সময় ${total.toLocaleString()}৳ নগদ দিন।` : `Pay ${total.toLocaleString()}৳ in cash on delivery.`) : (currentLang === 'bn' ? `${total.toLocaleString()}৳ ${methodName} পেমেন্ট করে নিচের তথ্য দিন।` : `Send ${total.toLocaleString()}৳ via ${methodName}, then fill below.`); // নির্দেশনা
        if (merchantLabelEl) merchantLabelEl.textContent = t.merchantLabel; // লেবেল
        if (merchantNumEl) merchantNumEl.textContent = cfg.type === 'mobile' ? SHARED_MOBILE_PAYMENT_NUMBER : '-'; // নম্বর
        if (senderLabelEl) senderLabelEl.textContent = t.labelSenderPhone; // লেবেল
        if (trxLabelEl) trxLabelEl.textContent = t.labelTrxId; // লেবেল
        if (senderInput) { senderInput.placeholder = t.placeholderSenderPhone; senderInput.required = isSelected && cfg.type === 'mobile'; } // রিকোয়ার্ড
        if (trxInput) { trxInput.placeholder = t.placeholderTrxId; trxInput.required = isSelected && cfg.type === 'mobile'; } // রিকোয়ার্ড
    }); // লুপ শেষ
} // updatePaymentUI শেষ
async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 6000) { // টাইমআউটসহ JSON fetch
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null; // কন্ট্রোলার
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null; // টাইমার
    try { const res = await fetch(url, { ...options, signal: ctrl?.signal }); if (!res.ok) return null; return await res.json(); } catch { return null; } finally { if (timer) clearTimeout(timer); } // try/catch/finally
} // fetchJsonWithTimeout শেষ
function populateSelectOptions(selectEl, options, placeholder, keepValue = '') { // সিলেক্টে অপশন বসায়
    if (!selectEl) return; // না থাকলে বেরিয়ে যায়
    selectEl.innerHTML = ''; // পুরোনো অপশন মুছে
    const ph = document.createElement('option'); ph.value = ''; ph.textContent = placeholder; selectEl.appendChild(ph); // প্লেসহোল্ডার
    options.forEach(opt => { const el = document.createElement('option'); el.value = opt.value; el.textContent = cleanDisplayText(opt.label); selectEl.appendChild(el); }); // অপশন যুক্ত
    if (keepValue && Array.from(selectEl.options).some(o => o.value === keepValue)) selectEl.value = keepValue; // আগের মান রাখা
} // populateSelectOptions শেষ
function renderCountrySelectKeepSelection(prevCountry = '') { // বর্তমান ভাষায় দেশ ড্রপডাউন আপডেট
    const t = translations[currentLang]; // অনুবাদ
    const selected = prevCountry || countrySelect?.value || 'Bangladesh'; // নির্বাচিত দেশ
    populateSelectOptions(countrySelect, onlineCountries.map(c => ({ value: c.name, label: getCountryLabel(c) })), t.selectCountryPlaceholder, selected); // বসানো
    if (countrySelect && !countrySelect.value) countrySelect.value = 'Bangladesh'; // ডিফল্ট বাংলাদেশ
} // renderCountrySelectKeepSelection শেষ
async function loadCountries() { // ব্যাকআপ চেইনসহ সব দেশ লোড করে
    const prevCountry = countrySelect?.value || 'Bangladesh'; // আগের দেশ
    const prevDistrict = districtSelect?.value || ''; // আগের জেলা
    const prevUpazila = upazilaSelect?.value || ''; // আগের উপজেলা
    const prevUnion = unionSelect?.value || ''; // আগের ইউনিয়ন
    let loaded = ALL_ISO_COUNTRIES.map(c => ({ ...c })); // ডিফল্ট পূর্ণ ১৯৫টি দেশ
    const restData = await fetchJsonWithTimeout(REST_COUNTRIES_URL); // ১ম API চেষ্টা
    if (Array.isArray(restData) && restData.length > 50) { // সফল হলে
        loaded = restData.map(c => ({ code: c.cca2 || '', name: c.name?.common || '' })).filter(c => c.name); // ম্যাপ
    } else { // না হলে ২য় API চেষ্টা
        const nowData = await fetchJsonWithTimeout(COUNTRIES_NOW_LIST_URL); // CountriesNow API
        if (Array.isArray(nowData?.data) && nowData.data.length > 50) { // সফল হলে
            loaded = nowData.data.map(c => ({ code: c.Iso2 || '', name: c.name || '' })).filter(c => c.name); // ম্যাপ
        } else { // তাও না হলে GitHub ব্যাকআপ
            const ghData = await fetchJsonWithTimeout(WORLD_COUNTRIES_FALLBACK_URLS[0]); // mledoze JSON
            if (Array.isArray(ghData) && ghData.length > 50) { // সফল হলে
                loaded = ghData.map(c => ({ code: c.cca2 || '', name: c.name?.common || '' })).filter(c => c.name); // ম্যাপ
            } // GitHub চেক শেষ
        } // ব্যাকআপ চেক শেষ
    } // API চেইন শেষ
    onlineCountries = loaded.sort((a, b) => getCountryLabel(a).localeCompare(getCountryLabel(b), currentLang === 'bn' ? 'bn' : 'en')); // ভাষা অনুযায়ী সাজানো
    renderCountrySelectKeepSelection(prevCountry); // দেশ ড্রপডাউন
    await onCountryChange(prevDistrict); // জেলা ড্রপডাউন
    if (prevUpazila) await onDistrictChange(prevUpazila); // উপজেলা ড্রপডাউন
    if (prevUnion) await onUpazilaChange(prevUnion); // ইউনিয়ন ড্রপডাউন
} // loadCountries শেষ
async function refreshGeoLabelsKeepSelection() { // নেটওয়ার্ক ছাড়াই ক্যাশ থেকে দেশ/জেলা/উপজেলা/ইউনিয়ন অনুবাদ
    if (!geoInitialized) return; // ইনিশিয়ালাইজ না হলে বাদ
    const prevCountry = countrySelect?.value || 'Bangladesh'; // দেশ
    const prevDistrict = districtSelect?.value || ''; // জেলা
    const prevUpazila = upazilaSelect?.value || ''; // উপজেলা
    const prevUnion = unionSelect?.value || ''; // ইউনিয়ন
    onlineCountries = [...onlineCountries].sort((a, b) => getCountryLabel(a).localeCompare(getCountryLabel(b), currentLang === 'bn' ? 'bn' : 'en')); // সাজানো
    renderCountrySelectKeepSelection(prevCountry); // দেশ আপডেট
    await onCountryChange(prevDistrict); // জেলা আপডেট
    if (prevUpazila) await onDistrictChange(prevUpazila); // উপজেলা আপডেট
    if (prevUnion) await onUpazilaChange(prevUnion); // ইউনিয়ন আপডেট
} // refreshGeoLabelsKeepSelection শেষ
async function ensureBdGeoData() { // BD জেলা/উপজেলা/ইউনিয়ন ক্যাশ করে
    if (!bdDistrictsCache) for (const url of [...BD_GEOCODE_DISTRICTS_URLS, ...BD_FALLBACK_DISTRICTS_URLS]) { const raw = await fetchJsonWithTimeout(url); const rows = extractTableRows(raw, 'districts'); if (rows.length > 0) { bdDistrictsCache = rows; break; } } // জেলা
    if (!bdUpazilasCache) for (const url of [...BD_GEOCODE_UPAZILAS_URLS, ...BD_FALLBACK_UPAZILAS_URLS]) { const raw = await fetchJsonWithTimeout(url); const rows = extractTableRows(raw, 'upazilas'); if (rows.length > 0) { bdUpazilasCache = rows; break; } } // উপজেলা
    if (!bdUnionsCache) for (const url of BD_UNIONS_URLS) { const raw = await fetchJsonWithTimeout(url); const rows = extractTableRows(raw, 'unions'); if (rows.length > 0) { bdUnionsCache = rows; break; } } // ইউনিয়ন
} // ensureBdGeoData শেষ
async function onCountryChange(keepDistrict = '') { // দেশ বদলালে জেলা/স্টেট লোড
    const t = translations[currentLang]; const country = countrySelect?.value || ''; // দেশ
    const prevDistrict = keepDistrict || districtSelect?.value || ''; // আগের জেলা সংরক্ষণ
    populateSelectOptions(upazilaSelect, [], t.selectUpazilaPlaceholder); populateSelectOptions(unionSelect, [], t.selectUnionPlaceholder); // রিসেট
    if (!country) { populateSelectOptions(districtSelect, [], t.selectDistrictPlaceholder); return; } // খালি হলে
    if (country.toLowerCase() === 'bangladesh') { // বাংলাদেশ
        if (!bdDistrictsCache) populateSelectOptions(districtSelect, [], t.loadingText); // প্রথমবার লোডিং
        await ensureBdGeoData(); // লোড
        if (bdDistrictsCache?.length) populateSelectOptions(districtSelect, bdDistrictsCache.map(d => ({ value: d.name, label: getDistrictLabel({ name: d.name, bn_name: d.bn_name }) })).sort((a, b) => a.label.localeCompare(b.label, currentLang === 'bn' ? 'bn' : 'en')), t.selectDistrictPlaceholder, prevDistrict); // API
        else populateSelectOptions(districtSelect, FALLBACK_BD_LOCATIONS.map(d => ({ value: d.nameEn, label: currentLang === 'bn' ? d.nameBn : d.nameEn })), t.selectDistrictPlaceholder, prevDistrict); // ব্যাকআপ
        return; // শেষ
    } // বাংলাদেশ শেষ
    populateSelectOptions(districtSelect, [], t.loadingText); // বিদেশের লোডিং
    const res = await fetchJsonWithTimeout(COUNTRIES_NOW_STATES_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ country }) }); // API
    populateSelectOptions(districtSelect, (res?.data?.states || []).map(s => ({ value: s.name, label: s.name })), t.selectDistrictPlaceholder, prevDistrict); // বসানো
} // onCountryChange শেষ
async function onDistrictChange(keepUpazila = '') { // জেলা বদলালে উপজেলা/শহর লোড
    const t = translations[currentLang]; const country = countrySelect?.value || ''; const district = districtSelect?.value || ''; // মান
    const prevUpazila = keepUpazila || upazilaSelect?.value || ''; // আগের উপজেলা সংরক্ষণ
    populateSelectOptions(unionSelect, [], t.selectUnionPlaceholder); // ইউনিয়ন রিসেট
    if (!district) { populateSelectOptions(upazilaSelect, [], t.selectUpazilaPlaceholder); return; } // খালি হলে
    if (country.toLowerCase() === 'bangladesh') { // বাংলাদেশ
        const distObj = (bdDistrictsCache || []).find(d => d.name === district); // জেলা অবজেক্ট
        if (distObj && Array.isArray(bdUpazilasCache)) { populateSelectOptions(upazilaSelect, bdUpazilasCache.filter(u => String(u.district_id) === String(distObj.id)).map(u => ({ value: u.name, label: getUpazilaLabel({ name: u.name, bn_name: u.bn_name }) })), t.selectUpazilaPlaceholder, prevUpazila); return; } // API
        const fb = FALLBACK_BD_LOCATIONS.find(d => d.nameEn === district); populateSelectOptions(upazilaSelect, (fb?.upazilas || []).map(u => ({ value: u, label: getUpazilaLabel({ name: u }) })), t.selectUpazilaPlaceholder, prevUpazila); return; // ব্যাকআপ
    } // বাংলাদেশ শেষ
    const key = `${country}__${district}`; let cities = stateCitiesCache.get(key); // ক্যাশ
    if (!cities) { const res = await fetchJsonWithTimeout(COUNTRIES_NOW_CITIES_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ country, state: district }) }); cities = Array.isArray(res?.data) ? res.data : []; stateCitiesCache.set(key, cities); } // fetch
    populateSelectOptions(upazilaSelect, cities.map(c => ({ value: c, label: c })), t.selectUpazilaPlaceholder, prevUpazila); // বসানো
} // onDistrictChange শেষ
async function onUpazilaChange(keepUnion = '') { // উপজেলা বদলালে ইউনিয়ন লোড
    const t = translations[currentLang]; const country = countrySelect?.value || ''; const upazila = upazilaSelect?.value || ''; // মান
    const prevUnion = keepUnion || unionSelect?.value || ''; // আগের ইউনিয়ন সংরক্ষণ
    if (country.toLowerCase() !== 'bangladesh' || !upazila || !Array.isArray(bdUpazilasCache) || !Array.isArray(bdUnionsCache)) { populateSelectOptions(unionSelect, [], t.selectUnionPlaceholder); return; } // শর্ত
    const upaObj = bdUpazilasCache.find(u => u.name === upazila); if (!upaObj) return; // উপজেলা অবজেক্ট
    const unions = bdUnionsCache.filter(un => String(un.upazilla_id) === String(upaObj.id)).map(un => ({ value: un.name, label: getUnionLabel({ name: un.name, bn_name: un.bn_name }) })); // ফিল্টার
    unions.push({ value: 'Other', label: t.manualUnionOption }); populateSelectOptions(unionSelect, unions, t.selectUnionPlaceholder, prevUnion); // বসানো
} // onUpazilaChange শেষ
async function resetCheckoutFormKeepDefaultCountry() { // চেকআউট ফর্ম ফাঁকা করে দেশ ডিফল্ট বাংলাদেশ রাখে
    const form = document.getElementById('checkoutForm'); // ফর্ম
    if (form) form.reset(); // সব ইনপুট রিসেট
    document.querySelectorAll('.payment-sender-input, .payment-trx-input').forEach(inp => { inp.value = ''; }); // পেমেন্ট ইনপুট ফাঁকা
    selectedPaymentMethod = 'cod'; // ডিফল্ট COD
    if (countrySelect) { // দেশ ড্রপডাউন
        if (!Array.from(countrySelect.options).some(o => o.value === 'Bangladesh')) renderCountrySelectKeepSelection('Bangladesh'); // অপশন নিশ্চিত
        countrySelect.value = 'Bangladesh'; // ডিফল্ট বাংলাদেশ
    } // দেশ চেক শেষ
    if (geoInitialized) await onCountryChange(''); // জেলা/উপজেলা/ইউনিয়ন রিসেট
    else { const t = translations[currentLang]; populateSelectOptions(districtSelect, [], t.selectDistrictPlaceholder); populateSelectOptions(upazilaSelect, [], t.selectUpazilaPlaceholder); populateSelectOptions(unionSelect, [], t.selectUnionPlaceholder); } // প্রাথমিক রিসেট
    updateDeliveryAndTotalUI(); // হিসাব ও পেমেন্ট UI আপডেট
} // resetCheckoutFormKeepDefaultCountry শেষ
function renderProducts() { // পণ্য গ্রিড রেন্ডার (ইউনিক code সহ)
    const grid = document.getElementById('productGrid'); const search = (document.getElementById('searchInput')?.value || '').trim().toLowerCase(); const t = translations[currentLang]; // রেফারেন্স
    const filtered = products.filter(p => (currentCategory === 'all' || p.category === currentCategory) && (!search || p.nameEn.toLowerCase().includes(search) || p.nameBn.toLowerCase().includes(search) || p.code.toLowerCase().includes(search))); // ফিল্টার
    grid.innerHTML = filtered.map(p => `<article class="product-card"><div class="product-img" onclick="openProductModal(${p.id})"><img src="${p.image}" alt="${currentLang === 'bn' ? p.nameBn : p.nameEn}"></div><span class="product-code">${t.codeLabel}: ${p.code}</span><h3 class="product-title" onclick="openProductModal(${p.id})">${currentLang === 'bn' ? p.nameBn : p.nameEn}</h3><div class="product-price">${t.currency}${p.price.toLocaleString()}</div><div class="card-actions"><button type="button" class="buy-now-btn" onclick="buyNow(${p.id})">${t.buyNow}</button><button type="button" class="add-btn" onclick="addToCart(${p.id})">${t.addToCart}</button></div></article>`).join(''); // কার্ড HTML
} // renderProducts শেষ
function addToCart(productId, openDrawer = false) { // কার্টে code-সহ পণ্য যোগ
    const p = products.find(item => item.id === productId); if (!p) return; // পণ্য খোঁজা
    const existing = cart.find(item => item.id === p.id); if (existing) existing.qty += 1; else cart.push({ id: p.id, code: p.code, nameEn: p.nameEn, nameBn: p.nameBn, price: p.price, image: p.image, qty: 1 }); // যোগ/আপডেট
    updateCartUI(); if (openDrawer) toggleCartDrawer(true); // UI ও ড্রয়ার
} // addToCart শেষ
function buyNow(productId) { // সরাসরি চেকআউট
    const p = products.find(item => item.id === productId); if (!p) return; // পণ্য
    directCheckoutItem = { id: p.id, code: p.code, nameEn: p.nameEn, nameBn: p.nameBn, price: p.price, image: p.image, qty: 1 }; // একক আইটেম
    closeProductModal(); openCheckoutModal(); // মডাল সুইচ
} // buyNow শেষ
function changeQty(productId, delta) { // পরিমাণ পরিবর্তন
    const item = cart.find(i => i.id === productId); if (!item) return; item.qty += delta; if (item.qty <= 0) cart = cart.filter(i => i.id !== productId); updateCartUI(); // আপডেট
} // changeQty শেষ
function removeFromCart(productId) { cart = cart.filter(i => i.id !== productId); updateCartUI(); } // কার্ট থেকে বাদ
function updateCartUI() { // কার্ট কাউন্ট, তালিকা ও মোট আপডেট
    const t = translations[currentLang]; const countEl = document.getElementById('cartCount'); const listEl = document.getElementById('cartItems'); const totalEl = document.getElementById('cartTotal'); // এলিমেন্ট
    if (countEl) countEl.textContent = cart.reduce((s, i) => s + i.qty, 0); if (totalEl) totalEl.textContent = `${t.currency}${calculateCheckoutTotal(cart).toLocaleString()}`; if (!listEl) return; // কাউন্ট ও মোট
    if (cart.length === 0) { listEl.innerHTML = `<p>${t.emptyCart}</p>`; return; } // খালি কার্ট
    listEl.innerHTML = cart.map(i => `<div class="cart-item"><div class="cart-item-info"><img class="cart-item-img" src="${i.image}" alt="${currentLang === 'bn' ? i.nameBn : i.nameEn}"><div class="cart-item-meta"><strong>${currentLang === 'bn' ? i.nameBn : i.nameEn}</strong><small>${t.codeLabel}: ${i.code} • ${t.currency}${i.price.toLocaleString()}</small></div></div><div class="cart-item-actions"><div class="qty-controls"><button type="button" class="qty-btn" onclick="changeQty(${i.id}, -1)">-</button><span>${i.qty}</span><button type="button" class="qty-btn" onclick="changeQty(${i.id}, 1)">+</button></div><button type="button" class="remove-item-btn" aria-label="${t.removeItemAria}" onclick="removeFromCart(${i.id})">${t.removeItem}</button></div></div>`).join(''); // তালিকা
} // updateCartUI শেষ
function toggleCartDrawer(forceOpen = null) { // কার্ট ড্রয়ার খোলা/বন্ধ
    const drawer = document.getElementById('cartDrawer'); const overlay = document.getElementById('overlay'); const shouldOpen = forceOpen !== null ? forceOpen : !drawer.classList.contains('open'); // অবস্থা
    drawer.classList.toggle('open', shouldOpen); overlay.classList.toggle('show', shouldOpen); // ক্লাস
} // toggleCartDrawer শেষ
function openProductModal(productId) { // প্রোডাক্ট মডাল খোলা
    const p = products.find(item => item.id === productId); if (!p) return; const t = translations[currentLang]; // তথ্য
    document.getElementById('modalImg').src = p.image; document.getElementById('modalCategory').textContent = `${p.category} • ${t.codeLabel}: ${p.code}`; // ছবি ও কোড
    document.getElementById('modalTitle').textContent = currentLang === 'bn' ? p.nameBn : p.nameEn; document.getElementById('modalPrice').textContent = `${t.currency}${p.price.toLocaleString()}`; document.getElementById('modalDesc').textContent = currentLang === 'bn' ? p.descBn : p.descEn; // টেক্সট
    document.getElementById('modalBuyNowBtn').textContent = t.buyNow; document.getElementById('modalAddBtn').textContent = t.addToCart; // বাটন টেক্সট
    document.getElementById('modalBuyNowBtn').onclick = () => buyNow(p.id); document.getElementById('modalAddBtn').onclick = () => { addToCart(p.id, true); closeProductModal(); }; // ইভেন্ট
    document.getElementById('productModal').classList.add('show'); document.getElementById('overlay').classList.add('show'); // খোলা
} // openProductModal শেষ
function closeProductModal() { document.getElementById('productModal')?.classList.remove('show'); if (!document.getElementById('checkoutModal')?.classList.contains('show')) document.getElementById('overlay')?.classList.remove('show'); } // মডাল বন্ধ
async function openCheckoutModal() { // চেকআউট মডাল খোলা
    const items = getCheckoutItems(); if (items.length === 0) return; const t = translations[currentLang]; // আইটেম
    document.getElementById('checkoutSummaryText').textContent = `${t.checkoutSummaryPrefix} ${items.map(i => `${i.code} (${currentLang === 'bn' ? i.nameBn : i.nameEn} x${i.qty})`).join(', ')}`; // সামারি
    updateDeliveryAndTotalUI(); if (!geoInitialized) { geoInitialized = true; await loadCountries(); } // হিসাব ও লোকেশন
    else if (countrySelect && !countrySelect.value) { countrySelect.value = 'Bangladesh'; await onCountryChange(''); } // বাংলাদেশ ডিফল্ট
    document.getElementById('checkoutModal').classList.add('show'); document.getElementById('overlay').classList.add('show'); // খোলা
} // openCheckoutModal শেষ
async function closeCheckoutModal() { // কার্ট অক্ষুণ্ণ রেখে মডাল বন্ধ ও ফর্ম ফাঁকা করে
    directCheckoutItem = null; // Buy Now আইটেম ক্লিয়ার
    document.getElementById('checkoutModal')?.classList.remove('show'); // মডাল বন্ধ
    document.getElementById('overlay')?.classList.remove('show'); // ওভারলে বন্ধ
    await resetCheckoutFormKeepDefaultCountry(); // ফর্ম ফাঁকা ও বাংলাদেশ ডিফল্ট
    updateCartUI(); // কার্ট UI আপডেট
} // closeCheckoutModal শেষ
function setLanguage(lang) { // ভাষা পরিবর্তন
    currentLang = lang === 'bn' ? 'bn' : 'en'; document.documentElement.lang = currentLang; // ভাষা সেট
    document.getElementById('btnEn')?.classList.toggle('active', currentLang === 'en'); document.getElementById('btnBn')?.classList.toggle('active', currentLang === 'bn'); // বাটন
    const t = translations[currentLang]; const setHtml = (id, v) => { const el = document.getElementById(id); if (el) el.innerHTML = v; }; const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; }; // হেল্পার
    setHtml('logoText', t.logoHtml); const search = document.getElementById('searchInput'); if (search) search.placeholder = t.searchPlaceholder; // হেডার ও সার্চ
    const textMap = { cartLabel: 'cartLabel', heroTitle: 'heroTitle', heroSubtitle: 'heroSubtitle', catAll: 'catAll', catElectronics: 'catElectronics', catOffice: 'catOffice', catFashion: 'catFashion', footerDesc: 'footerDesc', footerLinksTitle: 'footerLinksTitle', linkHome: 'linkHome', linkAllProducts: 'linkAllProducts', linkAbout: 'linkAbout', footerCatTitle: 'footerCatTitle', footerContactTitle: 'footerContactTitle', contactLocation: 'contactLocation', footerCopyright: 'footerCopyright', cartDrawerTitle: 'cartDrawerTitle', totalLabel: 'totalLabel', checkoutBtn: 'checkoutBtn', checkoutModalTitle: 'checkoutModalTitle', labelCustomerName: 'labelCustomerName', labelCustomerPhone: 'labelCustomerPhone', labelCustomerEmail: 'labelCustomerEmail', labelCustomerCountry: 'labelCustomerCountry', labelCustomerDistrict: 'labelCustomerDistrict', labelCustomerUpazila: 'labelCustomerUpazila', labelCustomerUnion: 'labelCustomerUnion', labelCustomerAddress: 'labelCustomerAddress', labelOrderNotes: 'labelOrderNotes', labelDeliveryMethod: 'labelDeliveryMethod', delLabelHome: 'delLabelHome', delDescHome: 'delDescHome', labelSubtotal: 'labelSubtotal', labelDeliveryCharge: 'labelDeliveryCharge', labelGrandTotal: 'labelGrandTotal', labelPaymentMethod: 'labelPaymentMethod', payLabelCod: 'payLabelCod', payLabelNagad: 'payLabelNagad', payLabelRocket: 'payLabelRocket', payLabelBkash: 'payLabelBkash', labelAgreeTerms: 'agreeTermsText', submitOrderBtn: 'submitOrderBtn' }; // ID থেকে অনুবাদ কী ম্যাপ
    Object.entries(textMap).forEach(([id, key]) => setText(id, t[key])); // সব টেক্সট আপডেট
    if (window.DateTimeWidget?.setLang) window.DateTimeWidget.setLang(currentLang); renderProducts(); updateCartUI(); updateDeliveryAndTotalUI(); // সিঙ্ক ও রেন্ডার
    refreshGeoLabelsKeepSelection(); // দেশ/জেলা/উপজেলা/ইউনিয়ন তৎক্ষণাৎ অনুবাদ
} // setLanguage শেষ
async function handleCheckoutSubmit(event) { // অর্ডার সাবমিট
    event.preventDefault(); if (isSubmittingOrder) return; const items = getCheckoutItems(); if (items.length === 0) return; // গার্ড
    const t = translations[currentLang]; const cfg = PAYMENT_CONFIG[selectedPaymentMethod] || PAYMENT_CONFIG.cod; // কনফিগ
    const activeItem = document.querySelector(`.payment-item[data-method="${selectedPaymentMethod}"]`); // কার্ড
    const senderNumber = (activeItem?.querySelector('.payment-sender-input')?.value || '').trim(); const trxId = (activeItem?.querySelector('.payment-trx-input')?.value || '').trim(); // পেমেন্ট ইনপুট
    if (cfg.type === 'mobile' && (!senderNumber || !trxId)) { alert(t.paymentMissingFields); return; } // ভ্যালিডেশন
    const subtotal = calculateCheckoutTotal(items); const deliveryFee = Number(HOME_DELIVERY_FEE) || 0; const grandTotal = subtotal + deliveryFee; // হিসাব
    const submitBtn = document.getElementById('submitOrderBtn'); const origText = submitBtn.textContent; isSubmittingOrder = true; submitBtn.disabled = true; submitBtn.textContent = t.sendingOrder; // লক
    const payload = { lang: currentLang, deliveryMethod: 'home_delivery', deliveryFee, subtotal, grandTotal, payment: { method: selectedPaymentMethod, receiverNumber: cfg.type === 'mobile' ? SHARED_MOBILE_PAYMENT_NUMBER : '', senderNumber: cfg.type === 'mobile' ? senderNumber : '', trxId: cfg.type === 'mobile' ? trxId : '' }, customer: { name: document.getElementById('customerName').value.trim(), phone: document.getElementById('customerPhone').value.trim(), email: document.getElementById('customerEmail').value.trim(), country: countrySelect.value, district: districtSelect.value, upazila: upazilaSelect.value, union: unionSelect.value, address: document.getElementById('customerAddress').value.trim(), notes: document.getElementById('customerOrderNotes').value.trim() }, items: items.map(i => ({ id: i.id, code: i.code, nameEn: i.nameEn, nameBn: i.nameBn, price: i.price, qty: i.qty })) }; // পেলোড
    try { await fetch(APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) }); alert(`${t.orderEmailsSent}\n${t.orderConfirmedPrefix}: ${items.map(i => `${i.code} x${i.qty}`).join(', ')}`); if (!directCheckoutItem) cart = []; await closeCheckoutModal(); updateCartUI(); } catch { alert(t.orderFailed); } finally { isSubmittingOrder = false; submitBtn.disabled = false; submitBtn.textContent = origText; } // POST ও রিসেট
} // handleCheckoutSubmit শেষ
document.addEventListener('DOMContentLoaded', () => { // DOM প্রস্তুত হলে ইভেন্ট বাইন্ড
    document.getElementById('btnEn')?.addEventListener('click', () => setLanguage('en')); document.getElementById('btnBn')?.addEventListener('click', () => setLanguage('bn')); // ভাষা
    document.getElementById('searchInput')?.addEventListener('input', renderProducts); // সার্চ
    document.querySelectorAll('.cat-btn').forEach(btn => btn.addEventListener('click', () => { document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); currentCategory = btn.dataset.cat || 'all'; renderProducts(); })); // ক্যাটাগরি
    document.querySelectorAll('.footer-cat-link').forEach(link => link.addEventListener('click', () => { currentCategory = link.dataset.cat || 'all'; document.querySelectorAll('.cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === currentCategory)); renderProducts(); })); // ফুটার ক্যাটাগরি
    document.getElementById('cartToggle')?.addEventListener('click', () => toggleCartDrawer(true)); document.getElementById('closeCart')?.addEventListener('click', () => toggleCartDrawer(false)); // কার্ট
    document.getElementById('checkoutBtn')?.addEventListener('click', () => { toggleCartDrawer(false); openCheckoutModal(); }); document.getElementById('closeModal')?.addEventListener('click', closeProductModal); document.getElementById('closeCheckoutModal')?.addEventListener('click', closeCheckoutModal); // মডাল
    document.getElementById('overlay')?.addEventListener('click', () => { toggleCartDrawer(false); closeProductModal(); closeCheckoutModal(); }); // ওভারলে
    document.querySelectorAll('input[name="paymentMethod"]').forEach(r => r.addEventListener('change', () => { selectedPaymentMethod = r.value || 'cod'; updatePaymentUI(); })); // পেমেন্ট
    countrySelect?.addEventListener('change', () => onCountryChange()); districtSelect?.addEventListener('change', () => onDistrictChange()); upazilaSelect?.addEventListener('change', () => onUpazilaChange()); // লোকেশন
    document.getElementById('checkoutForm')?.addEventListener('submit', handleCheckoutSubmit); setLanguage('en'); // সাবমিট ও শুরু
}); // DOMContentLoaded শেষ
