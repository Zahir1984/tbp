// date_time.js — যেকোনো ওয়েবপেজে <script src="date_time.js" defer></script> দিয়ে লিংক করে ব্যবহারযোগ্য উইজেট // ফাইলের পরিচিতি
(function (global) { // গ্লোবাল স্কোপ দূষিত না করতে IIFE শুরু
    'use strict'; // কড়া মোড চালু করে অঘোষিত ভেরিয়েবল ও সাধারণ ভুল ধরা হয়

    const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']; // ০-৯ ইংরেজি অঙ্কের বাংলা রূপ

    const ENGLISH_MONTHS_UPPER = [ // বড় হাতের ইংরেজি মাসের তালিকা
        'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', // প্রথম ৬ মাস
        'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER' // শেষ ৬ মাস
    ]; // ENGLISH_MONTHS_UPPER শেষ

    const BANGLA_MONTHS_EN = [ // বাংলা মাসের রোমান/ইংরেজি নামের তালিকা
        'BOISHAKH', 'JOISTHO', 'ASHARH', 'SHRABON', 'BHADRO', 'ASHWIN', // প্রথম ৬ বাংলা মাস
        'KARTIK', 'AGRAHAYON', 'POUSH', 'MAGH', 'FALGUN', 'CHOITRO' // শেষ ৬ বাংলা মাস
    ]; // BANGLA_MONTHS_EN শেষ

    const WEEKDAYS_BN = { // ইংরেজি বারের বাংলা অনুবাদ
        SUNDAY: 'রবিবার', // রবিবার
        MONDAY: 'সোমবার', // সোমবার
        TUESDAY: 'মঙ্গলবার', // মঙ্গলবার
        WEDNESDAY: 'বুধবার', // বুধবার
        THURSDAY: 'বৃহস্পতিবার', // বৃহস্পতিবার
        FRIDAY: 'শুক্রবার', // শুক্রবার
        SATURDAY: 'শনিবার' // শনিবার
    }; // WEEKDAYS_BN শেষ

    const LOCATION_BN = { // পরিচিত শহরের বাংলা নাম
        DHAKA: 'ঢাকা', // ঢাকা
        ROME: 'রোম', // রোম (ইতালি)
        MILAN: 'মিলান', // মিলান (ইতালি)
        LONDON: 'লন্ডন', // লন্ডন
        NEW_YORK: 'নিউ ইয়র্ক', // নিউ ইয়র্ক
        DUBAI: 'দুবাই', // দুবাই
        RIYADH: 'রিয়াদ', // রিয়াদ
        KOLKATA: 'কলকাতা', // কলকাতা
        TORONTO: 'টরন্টো', // টরন্টো
        TOKYO: 'টোকিও', // টোকিও
        LOCAL: 'স্থানীয়' // স্থানীয়
    }; // LOCATION_BN শেষ

    const HIJRI_MONTHS_EN = { // আরবি/হিজরি মাসের ইংরেজি/রোমান নামের ম্যাপ
        1: 'MUHARRAM', // ১ম মাস
        2: 'SAFAR', // ২য় মাস
        3: 'RABI AL-AWWAL', // ৩য় মাস
        4: 'RABI AL-THANI', // ৪র্থ মাস
        5: 'JUMADA AL-AWWAL', // ৫ম মাস
        6: 'JUMADA AL-THANI', // ৬ষ্ঠ মাস
        7: 'ROJOB', // ৭ম মাস
        8: 'SHABAN', // ৮ম মাস
        9: 'RAMADAN', // ৯ম মাস
        10: 'SHAWWAL', // ১০ম মাস
        11: 'DHU AL-QADAH', // ১১তম মাস
        12: 'DHU AL-HIJJAH' // ১২তম মাস
    }; // HIJRI_MONTHS_EN শেষ

    const HIJRI_MONTHS_BN = { // আরবি/হিজরি মাসের বাংলা নামের ম্যাপ
        1: 'মুহাররম', // ১ম মাস
        2: 'সফর', // ২য় মাস
        3: 'রবিউল আউয়াল', // ৩য় মাস
        4: 'রবিউস সানি', // ৪র্থ মাস
        5: 'জমাদিউল আউয়াল', // ৫ম মাস
        6: 'জমাদিউস সানি', // ৬ষ্ঠ মাস
        7: 'রজব', // ৭ম মাস
        8: 'শাবান', // ৮ম মাস
        9: 'রমজান', // ৯ম মাস
        10: 'শাওয়াল', // ১০ম মাস
        11: 'জিলকদ', // ১১তম মাস
        12: 'জিলহজ' // ১২তম মাস
    }; // HIJRI_MONTHS_BN শেষ

    const DEFAULT_OPTIONS = { // ডিফল্ট কনফিগারেশন অবজেক্ট
        elementId: 'currentDateTime', // যে HTML এলিমেন্টে তারিখ ও সময় বসবে তার ID
        timeZone: null, // null থাকলে ভিজিটরের দেশ/টাইমজোন অটো নেবে
        useIpFallback: true, // ব্রাউজার টাইমজোন না মিললে IP থেকে টাইমজোন নেবে কি না
        banglaOffsetDays: -1, // বাংলা তারিখের অফসেট
        hijriOffsetDays: null, // null থাকলে Asia/Dhaka-তে -1 ও অন্যত্র 0
        intervalMs: 1000, // প্রতি ১ সেকেন্ডে আপডেট লুপ
        lang: null // null থাকলে পেজের currentLang বা <html lang> অনুযায়ী ভাষা নেবে
    }; // DEFAULT_OPTIONS শেষ

    let activeConfig = Object.assign({}, DEFAULT_OPTIONS); // বর্তমানে চালু থাকা কনফিগারেশন কপি
    let resolvedTimeZone = null; // চূড়ান্তভাবে নির্ধারিত টাইমজোন
    let timerId = null; // setInterval আইডি

    function toBanglaDigits(value) { // ইংরেজি অঙ্ককে বাংলা অঙ্কে রূপান্তর করে
        return String(value).replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)]); // প্রতিটি অঙ্ক বদলে বাংলা অঙ্ক বসায়
    } // toBanglaDigits শেষ

    function isLeapYear(year) { // গ্রেগরিয়ান অধিবর্ষ (লিপ-ইয়ার) যাচাই করে
        return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0); // লিপ-ইয়ারের নিয়ম
    } // isLeapYear শেষ

    function isValidTimeZone(tz) { // প্রদত্ত টাইমজোন বৈধ কি না যাচাই করে
        if (!tz || typeof tz !== 'string') return false; // খালি বা স্ট্রিং না হলে false
        try { // বৈধতা যাচাই ব্লক
            Intl.DateTimeFormat(undefined, { timeZone: tz }); // ওই টাইমজোনে ফরম্যাটার তৈরি
            return true; // বৈধ হলে true
        } catch { // ত্রুটি হলে
            return false; // অবৈধ হলে false
        } // catch শেষ
    } // isValidTimeZone শেষ

    function detectBrowserTimeZone() { // ভিজিটরের ডিভাইস/ব্রাউজার থেকে টাইমজোন বের করে
        try { // নিরাপদভাবে পড়ার ব্লক
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone; // ব্রাউজারের IANA টাইমজোন
            return isValidTimeZone(tz) ? tz : null; // বৈধ হলে ফেরত দেয়
        } catch { // ব্যর্থ হলে
            return null; // null ফেরত দেয়
        } // catch শেষ
    } // detectBrowserTimeZone শেষ

    async function detectTimeZoneByIp() { // ব্রাউজার টাইমজোন না পেলে IP থেকে টাইমজোন আনে
        const endpoints = [ // ফ্যালব্যাক API-গুলোর তালিকা
            async () => { // ১ম API: ipapi.co
                const res = await fetch('https://ipapi.co/json/', { cache: 'no-store' }); // ক্যাশ ছাড়া রিকোয়েস্ট
                if (!res.ok) throw new Error('ipapi failed'); // ত্রুটি হলে থ্রো
                const data = await res.json(); // JSON পার্স
                return data && data.timezone; // টাইমজোন ফেরত
            }, // ১ম API শেষ
            async () => { // ২য় API: timeapi.io
                const res = await fetch('https://timeapi.io/api/timezone/ip', { cache: 'no-store' }); // ক্যাশ ছাড়া রিকোয়েস্ট
                if (!res.ok) throw new Error('timeapi failed'); // ত্রুটি হলে থ্রো
                const data = await res.json(); // JSON পার্স
                return data && data.timeZone; // টাইমজোন ফেরত
            } // ২য় API শেষ
        ]; // endpoints শেষ

        for (const getTz of endpoints) { // তালিকা ধরে একে একে চেষ্টা করে
            try { // নেটওয়ার্ক কল সুরক্ষা
                const tz = await getTz(); // API থেকে টাইমজোন নেয়
                if (isValidTimeZone(tz)) return tz; // বৈধ হলে ফেরত দেয়
            } catch { // ব্যর্থ হলে পরের API-তে যায়
                // পরবর্তী ফ্যালব্যাক চেষ্টা হবে
            } // catch শেষ
        } // লুপ শেষ
        return null; // না পেলে null
    } // detectTimeZoneByIp শেষ

    function getCurrentLang() { // বর্তমান ভাষা ('en' বা 'bn') নির্ধারণ করে
        if (activeConfig.lang === 'bn' || activeConfig.lang === 'en') { // উইজেটে সরাসরি ভাষা সেট থাকলে
            return activeConfig.lang; // সেটিই ব্যবহার করে
        } // শর্ত শেষ
        if (typeof global.currentLang === 'string' && (global.currentLang === 'bn' || global.currentLang === 'en')) { // মূল পেজে currentLang থাকলে
            return global.currentLang; // তার সাথে সিঙ্ক করে
        } // শর্ত শেষ
        return document.documentElement.lang === 'bn' ? 'bn' : 'en'; // নইলে <html lang> দেখে সিদ্ধান্ত নেয়
    } // getCurrentLang শেষ

    function getLocationLabel(timeZone, lang) { // টাইমজোন থেকে ভাষা অনুযায়ী শহরের/অঞ্চলের নাম বের করে
        if (!timeZone) return lang === 'bn' ? LOCATION_BN.LOCAL : 'LOCAL'; // টাইমজোন না থাকলে
        const parts = timeZone.split('/'); // যেমন 'Europe/Rome' -> ['Europe', 'Rome']
        const rawCity = (parts[parts.length - 1] || timeZone).replace(/_/g, ' ').toUpperCase(); // আন্ডারস্কোর বাদ দিয়ে UPPERCASE
        if (lang === 'bn') { // বাংলা হলে
            const key = rawCity.replace(/\s+/g, '_'); // ম্যাপের কী তৈরি
            return LOCATION_BN[key] || rawCity; // বাংলা নাম থাকলে সেটি, নইলে মূল নাম
        } // শর্ত শেষ
        return rawCity; // ইংরেজি হলে মূল নাম
    } // getLocationLabel শেষ

    function getLocalParts(date, timeZone) { // নির্ধারিত টাইমজোনের তারিখ, বার ও সময় আলাদা করে
        const options = { // Intl ফরম্যাটারের অপশন
            year: 'numeric', // ৪ সংখ্যার বছর
            month: '2-digit', // ২ সংখ্যার মাস
            day: '2-digit', // ২ সংখ্যার দিন
            hour: '2-digit', // ২ সংখ্যার ঘণ্টা
            minute: '2-digit', // ২ সংখ্যার মিনিট
            second: '2-digit', // ২ সংখ্যার সেকেন্ড
            weekday: 'long', // সম্পূর্ণ বারের নাম
            hour12: false // ২৪-ঘণ্টা ভিত্তি (পরে ১২-ঘণ্টায় রূপান্তর হবে)
        }; // options শেষ
        if (timeZone) options.timeZone = timeZone; // টাইমজোন থাকলে যুক্ত করে

        const formatter = new Intl.DateTimeFormat('en-CA', options); // ফরম্যাটার তৈরি
        const parts = formatter.formatToParts(date); // অংশগুলোতে ভাগ করে
        const getVal = (type) => parts.find((p) => p.type === type)?.value; // অংশের মান বের করার হেল্পার

        const rawHour = Number(getVal('hour')); // কাঁচা ঘণ্টা সংখ্যা
        return { // পরিচ্ছন্ন অবজেক্ট ফেরত
            year: Number(getVal('year')), // বছর
            month: Number(getVal('month')), // মাস (১-১২)
            day: Number(getVal('day')), // দিন (১-৩১)
            hour24: rawHour === 24 ? 0 : rawHour, // মধ্যরাতের ২৪-কে ০ করে
            minute: (getVal('minute') || '00').padStart(2, '0'), // মিনিট (২ অঙ্কে)
            second: (getVal('second') || '00').padStart(2, '0'), // সেকেন্ড (২ অঙ্কে)
            weekday: (getVal('weekday') || '').toUpperCase() // বারের নাম বড় হাতের অক্ষরে
        }; // রিটার্ন শেষ
    } // getLocalParts শেষ

    function getBanglaDate(localParts, offsetDays) { // অফসেটসহ বাংলা দিন, মাস ও বঙ্গাব্দ হিসাব করে
        const baseUTC = Date.UTC(localParts.year, localParts.month - 1, localParts.day); // বর্তমান লোকাল তারিখ UTC-তে
        const shiftedDate = new Date(baseUTC + Number(offsetDays || 0) * 86400000); // অফসেট দিন যোগ/বিয়োগ
        const year = shiftedDate.getUTCFullYear(); // সমন্বিত বছর
        const month = shiftedDate.getUTCMonth() + 1; // সমন্বিত মাস (১-১২)
        const day = shiftedDate.getUTCDate(); // সমন্বিত দিন

        const banglaMonths = [ // ১২টি বাংলা মাস ও তাদের দিনসংখ্যা
            { name: 'বৈশাখ', days: 31 }, // বৈশাখ
            { name: 'জ্যৈষ্ঠ', days: 31 }, // জ্যৈষ্ঠ
            { name: 'আষাঢ়', days: 31 }, // আষাঢ়
            { name: 'শ্রাবণ', days: 31 }, // শ্রাবণ
            { name: 'ভাদ্র', days: 31 }, // ভাদ্র
            { name: 'আশ্বিন', days: 30 }, // আশ্বিন
            { name: 'কার্তিক', days: 30 }, // কার্তিক
            { name: 'অগ্রহায়ণ', days: 30 }, // অগ্রহায়ণ
            { name: 'পৌষ', days: 30 }, // পৌষ
            { name: 'মাঘ', days: 30 }, // মাঘ
            { name: 'ফাল্গুন', days: isLeapYear(year) ? 31 : 30 }, // লিপ-ইয়ারে ৩১, নইলে ৩০
            { name: 'চৈত্র', days: 30 } // চৈত্র
        ]; // banglaMonths শেষ

        const currentDateUTC = Date.UTC(year, month - 1, day); // সমন্বিত তারিখ UTC-তে
        const boishakhStartUTC = Date.UTC(year, 3, 14); // ওই বছরের ১৪ এপ্রিল UTC-তে

        let bYear = year - 593; // প্রাথমিক বঙ্গাব্দ
        let diffDays; // ১ বৈশাখ থেকে দিনের পার্থক্য

        if (currentDateUTC >= boishakhStartUTC) { // ১৪ এপ্রিল বা তার পর হলে
            diffDays = Math.floor((currentDateUTC - boishakhStartUTC) / 86400000); // দিনের পার্থক্য
        } else { // ১৪ এপ্রিলের আগে হলে
            bYear = year - 594; // বঙ্গাব্দ ১ বছর পেছায়
            const prevBoishakhUTC = Date.UTC(year - 1, 3, 14); // আগের বছরের ১৪ এপ্রিল
            diffDays = Math.floor((currentDateUTC - prevBoishakhUTC) / 86400000); // দিনের পার্থক্য
        } // শর্ত শেষ

        let bMonthIndex = 0; // মাসের সূচক
        while (bMonthIndex < banglaMonths.length && diffDays >= banglaMonths[bMonthIndex].days) { // সঠিক মাসে পৌঁছানো
            diffDays -= banglaMonths[bMonthIndex].days; // মাসের দিন বিয়োগ
            bMonthIndex++; // পরের মাস
        } // লুপ শেষ

        const dayNum = diffDays + 1; // বাংলা তারিখ সংখ্যা
        return { // ইংরেজি ও বাংলা উভয় রূপ ফেরত
            dayEn: dayNum, // ইংরেজি অঙ্কে দিন
            monthEn: BANGLA_MONTHS_EN[bMonthIndex] || '', // রোমান/ইংরেজি বাংলা মাস
            yearEn: bYear, // ইংরেজি অঙ্কে বঙ্গাব্দ
            dayBn: toBanglaDigits(dayNum), // বাংলা অঙ্কে দিন
            monthBn: banglaMonths[bMonthIndex]?.name || '', // বাংলা মাস
            yearBn: toBanglaDigits(bYear) // বাংলা অঙ্কে বঙ্গাব্দ
        }; // রিটার্ন শেষ
    } // getBanglaDate শেষ

    function getHijriDate(date, timeZone, offsetDays) { // নির্ধারিত টাইমজোনে হিজরি তারিখ (ইংরেজি ও বাংলা) বের করে
        const shiftedDate = new Date(date.getTime() + Number(offsetDays || 0) * 86400000); // অফসেট দিন যোগ/বিয়োগ
        const options = { day: 'numeric', month: 'numeric', year: 'numeric' }; // হিজরি অপশন
        if (timeZone) options.timeZone = timeZone; // টাইমজোন যুক্ত করা

        const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', options); // উম্মুল কুরা হিজরি ক্যালেন্ডার
        const parts = formatter.formatToParts(shiftedDate); // অংশগুলোতে ভাগ করা

        const hDay = Number(parts.find((p) => p.type === 'day')?.value || 1); // হিজরি দিন
        const hMonth = Number(parts.find((p) => p.type === 'month')?.value || 1); // হিজরি মাস (১-১২)
        const hYear = Number(parts.find((p) => p.type === 'year')?.value || 1); // হিজরি সাল

        return { // ইংরেজি ও বাংলা উভয় রূপ ফেরত
            dayEn: hDay, // ইংরেজি হিজরি দিন
            monthEn: HIJRI_MONTHS_EN[hMonth] || '', // ইংরেজি হিজরি মাস
            yearEn: hYear, // ইংরেজি হিজরি সাল
            dayBn: toBanglaDigits(hDay), // বাংলা হিজরি দিন
            monthBn: HIJRI_MONTHS_BN[hMonth] || '', // বাংলা হিজরি মাস
            yearBn: toBanglaDigits(hYear) // বাংলা হিজরি সাল
        }; // রিটার্ন শেষ
    } // getHijriDate শেষ

    function resolveHijriOffset(timeZone, configuredOffset) { // কার্যকর হিজরি অফসেট নির্ধারণ করে
        if (configuredOffset !== null && configuredOffset !== undefined && !Number.isNaN(Number(configuredOffset))) { // ম্যানুয়াল অফসেট থাকলে
            return Number(configuredOffset); // সেটিই ব্যবহার করে
        } // শর্ত শেষ
        return timeZone === 'Asia/Dhaka' ? -1 : 0; // বাংলাদেশের ক্ষেত্রে -1 দিন, অন্যত্র 0
    } // resolveHijriOffset শেষ

    function formatDateTimePayload(now, timeZone, banglaOffsetDays, hijriOffsetDays, lang) { // ভাষা অনুযায়ী সম্পূর্ণ স্ট্রিং তৈরি করে
        const local = getLocalParts(now, timeZone); // লোকাল তারিখ, বার ও সময়
        const isBn = lang === 'bn'; // বাংলা ভাষা কি না
        const locationLabel = getLocationLabel(timeZone, lang); // শহর/অঞ্চলের নাম

        const isPM = local.hour24 >= 12; // দুপুর ১২টা বা তার পর কি না
        let hours12 = local.hour24 % 12; // ২৪-ঘণ্টা থেকে ১২-ঘণ্টায় রূপান্তর
        hours12 = hours12 ? hours12 : 12; // ০ হলে ১২ দেখায়
        const hourStr = String(hours12).padStart(2, '0'); // ২ অঙ্কের ঘণ্টা

        const bangla = getBanglaDate(local, banglaOffsetDays); // বাংলা পঞ্জিকা
        const effectiveHijriOffset = resolveHijriOffset(timeZone, hijriOffsetDays); // কার্যকর হিজরি অফসেট
        const hijri = getHijriDate(now, timeZone, effectiveHijriOffset); // হিজরি পঞ্জিকা

        if (isBn) { // বাংলা সিলেক্ট থাকলে সব লেখাই বাংলায়
            const weekdayBn = WEEKDAYS_BN[local.weekday] || local.weekday; // বারের বাংলা নাম
            const dayBn = toBanglaDigits(local.day); // তারিখ বাংলা অঙ্কে
            const monthBn = toBanglaDigits(local.month).padStart(2, '০'); // মাস বাংলা অঙ্কে
            const yearBn = toBanglaDigits(local.year); // বছর বাংলা অঙ্কে
            const ampmBn = isPM ? 'অপরাহ্ন' : 'পূর্বাহ্ন'; // বাংলা সময়কাল
            const timeBn = `${toBanglaDigits(hourStr)}:${toBanglaDigits(local.minute)}:${toBanglaDigits(local.second)} ${ampmBn}`; // বাংলা সময়

            return ( // সম্পূর্ণ বাংলা ফরম্যাট
                `${locationLabel}, ${weekdayBn} ${dayBn}-${monthBn}-${yearBn} | ` + // শহর, বার ও তারিখ
                `সময়: ${timeBn} | ` + // বাংলা সময়
                `${hijri.dayBn} ${hijri.monthBn}, ${hijri.yearBn} হিজরি | ` + // বাংলা হিজরি তারিখ
                `${bangla.dayBn} ${bangla.monthBn}, ${bangla.yearBn} বঙ্গাব্দ` // বাংলা তারিখ ও বঙ্গাব্দ
            ); // রিটার্ন শেষ
        } // বাংলা ব্লক শেষ

        const monthNameEn = ENGLISH_MONTHS_UPPER[local.month - 1] || ''; // বড় হাতের ইংরেজি মাস
        const ampmEn = isPM ? 'PM' : 'AM'; // ইংরেজি সময়কাল
        const timeEn = `${hourStr}:${local.minute}:${local.second} ${ampmEn}`; // ইংরেজি সময়

        return ( // সম্পূর্ণ ইংরেজি ফরম্যাট
            `${locationLabel}, ${local.weekday} ${local.day} ${monthNameEn} ${local.year} | ` + // শহর, বার ও তারিখ
            `TIME: ${timeEn} | ` + // ইংরেজি সময়
            `${hijri.dayEn} ${hijri.monthEn}, ${hijri.yearEn} HIJRI | ` + // ইংরেজি হিজরি তারিখ
            `${bangla.dayEn} ${bangla.monthEn}, ${bangla.yearEn} BANGABDO` // ইংরেজি বাংলা তারিখ
        ); // রিটার্ন শেষ
    } // formatDateTimePayload শেষ

    function wrapFixedDigits(text) { // প্রতিটি অঙ্ককে সমান প্রস্থের বক্সে লক করে
        return String(text).replace(/[০-৯0-9]/g, (ch) => ( // অঙ্ক ধরলে
            `<span style="display:inline-block;width:0.78em;text-align:center;">${ch}</span>` // স্থির প্রস্থের অঙ্ক বক্স
        )); // রিপ্লেস শেষ
    } // wrapFixedDigits শেষ

    function updateDateTime() { // DOM এলিমেন্টে সর্বশেষ তারিখ ও সময় বসায়
        const now = new Date(); // বর্তমান মুহূর্ত
        const tz = isValidTimeZone(activeConfig.timeZone) ? activeConfig.timeZone : resolvedTimeZone; // কার্যকর টাইমজোন
        const lang = getCurrentLang(); // বর্তমান ভাষা
        const text = formatDateTimePayload(now, tz, activeConfig.banglaOffsetDays, activeConfig.hijriOffsetDays, lang); // মূল স্ট্রিং
        const el = document.getElementById(activeConfig.elementId); // টার্গেট এলিমেন্ট খোঁজা
        if (!el) return text; // এলিমেন্ট না থাকলে বেরিয়ে যায়

        const escaped = text // সাধারণ টেক্সট নিরাপদ করা
            .replace(/&/g, '&amp;') // & এস্কেপ
            .replace(/</g, '&lt;') // < এস্কেপ
            .replace(/>/g, '&gt;'); // > এস্কেপ

        const lockedHtml = escaped.replace( // শুধু সময়ের অংশটুকু লক করা
            /(সময়:\s*|TIME:\s*)([^\s|]+)(\s+(?:পূর্বাহ্ন|অপরাহ্ন|AM|PM))?/, // সময় ম্যাচ
            (_, label, clock, period = '') => ( // কাস্টম রিপ্লেস
                `<span style="display:inline-block;white-space:nowrap;">` + // সময় কন্টেইনার
                `${label}${wrapFixedDigits(clock)}${period}` + // স্থির অঙ্কসহ সময়
                `</span>` // কন্টেইনার শেষ
            ) // রিপ্লেস ফাংশন শেষ
        ); // ম্যাচ শেষ

        if (el.innerHTML !== lockedHtml) { // অপ্রয়োজনীয় রি-রেন্ডার এড়ানো
            el.innerHTML = lockedHtml; // আপডেট
        } // শর্ত শেষ
        return text; // টেক্সট ফেরত
    } // updateDateTime শেষ

    function startLoop() { // নিয়মিত বিরতিতে আপডেট লুপ শুরু করে
        if (timerId !== null) clearInterval(timerId); // আগের টাইমার থাকলে পরিষ্কার
        updateDateTime(); // সাথে সাথে একবার আপডেট
        timerId = setInterval(updateDateTime, activeConfig.intervalMs); // নির্ধারিত বিরতিতে পুনরায় চালানো
    } // startLoop শেষ

    async function init(customOptions) { // টাইমজোন নির্ধারণ ও উইজেট চালু করে
        activeConfig = Object.assign({}, DEFAULT_OPTIONS, customOptions || {}); // অপশন একত্র করা
        if (isValidTimeZone(activeConfig.timeZone)) { // ম্যানুয়াল টাইমজোন থাকলে
            resolvedTimeZone = activeConfig.timeZone; // সেটিই সেট করা
            startLoop(); // লুপ শুরু
            return resolvedTimeZone; // ফেরত
        } // শর্ত শেষ
        resolvedTimeZone = detectBrowserTimeZone(); // ব্রাউজার টাইমজোন নেওয়া
        startLoop(); // প্রাথমিক লুপ শুরু
        if (!resolvedTimeZone && activeConfig.useIpFallback) { // না মিললে IP ফ্যালব্যাক
            const ipTz = await detectTimeZoneByIp(); // IP থেকে টাইমজোন
            if (ipTz) { // পাওয়া গেলে
                resolvedTimeZone = ipTz; // আপডেট
                updateDateTime(); // সাথে সাথে রিফ্রেশ
            } // শর্ত শেষ
        } // শর্ত শেষ
        return resolvedTimeZone; // চূড়ান্ত টাইমজোন ফেরত
    } // init শেষ

    global.DateTimeWidget = { // অন্য পেজ বা script.js থেকে নিয়ন্ত্রণের গ্লোবাল API
        init: init, // নতুন অপশন দিয়ে শুরু
        refresh: updateDateTime, // তাৎক্ষণিক রিফ্রেশ
        setLang: function (lang) { // ভাষা ('en' বা 'bn') বদলানোর মেথড
            activeConfig.lang = (lang === 'bn' || lang === 'en') ? lang : null; // বৈধ ভাষা সেট
            updateDateTime(); // সাথে সাথে আপডেট
        }, // setLang শেষ
        getTimeZone: function () { // বর্তমান টাইমজোন ফেরত
            return isValidTimeZone(activeConfig.timeZone) ? activeConfig.timeZone : resolvedTimeZone; // ফেরত
        } // getTimeZone শেষ
    }; // DateTimeWidget শেষ

    function autoInit() { // <script data-*> অ্যাট্রিবিউট পড়ে স্বয়ংক্রিয়ভাবে চালু হয়
        const scriptTag = document.currentScript; // বর্তমান <script> ট্যাগ
        const dataset = scriptTag ? scriptTag.dataset : {}; // data-* অ্যাট্রিবিউটগুলো
        init({ // স্বয়ংক্রিয় init কল
            elementId: dataset.target || DEFAULT_OPTIONS.elementId, // কাস্টম ID
            timeZone: dataset.timezone || null, // কাস্টম টাইমজোন
            useIpFallback: dataset.ipFallback !== 'false', // IP ফ্যালব্যাক
            banglaOffsetDays: dataset.banglaOffset !== undefined ? Number(dataset.banglaOffset) : DEFAULT_OPTIONS.banglaOffsetDays, // বাংলা অফসেট
            hijriOffsetDays: dataset.hijriOffset !== undefined ? Number(dataset.hijriOffset) : DEFAULT_OPTIONS.hijriOffsetDays, // হিজরি অফসেট
            lang: dataset.lang || null // প্রাথমিক ভাষা
        }); // init কল শেষ
    } // autoInit শেষ

    if (document.readyState === 'loading') { // DOM লোড হতে থাকলে
        document.addEventListener('DOMContentLoaded', autoInit); // প্রস্তুত হলে autoInit
    } else { // DOM ইতিমধ্যে প্রস্তুত থাকলে
        autoInit(); // সরাসরি autoInit
    } // শর্ত শেষ
})(window); // window পাস করে IIFE শেষ
