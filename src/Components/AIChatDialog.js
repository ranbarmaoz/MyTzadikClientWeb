import React, { useState } from 'react';
import { FaPaperPlane, FaTimes, FaRobot } from 'react-icons/fa';
import { palette } from "../Hooks/themeSignal";

// Mock AI responses for demo (works without API key)
const getMockAIResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();

    // ===== CONVERSATIONAL RESPONSES =====

    // Greetings
    if (msg.includes('שלום') || msg.includes('היי') || msg.includes('הלו') || msg.includes('בוקר טוב') || msg.includes('ערב טוב')) {
        return 'שלום! שמח לעזור לך. איזה ציון או מידע על קברי צדיקים מעניין אותך היום?';
    }

    // Thank you
    if (msg.includes('תודה') || msg.includes('תודה רבה') || msg.includes('מעולה') || msg.includes('מושלם')) {
        return 'בשמחה! אם יש לך שאלות נוספות על ציונים או קברי צדיקים, אני כאן לעזור.';
    }

    // Help requests
    if (msg.includes('עזרה') || msg.includes('תעזור') || msg === 'מה אתה יכול' || msg.includes('מה אפשר לשאול')) {
        return 'אני יכול לעזור בנושאים הבאים:\n\n• מיקומים מדויקים של ציונים\n• סגולות ותפילות ספציפיות\n• נגישות לנכים\n• שעות פתיחה\n• המלצות לפי מטרת התפילה\n• היסטוריה ומידע על צדיקים\n\nפשוט שאל את השאלה שלך!';
    }

    // Yes/No acknowledgments
    if (msg === 'כן' || msg === 'נכון' || msg === 'בסדר' || msg === 'אוקיי') {
        return 'מצוין! איך אוכל לעזור לך עכשיו?';
    }

    if (msg === 'לא' || msg === 'לא רוצה') {
        return 'בסדר גמור. אם תרצה משהו אחר, אני כאן.';
    }

    // Confusion/unclear
    if (msg.includes('לא הבנתי') || msg.includes('לא ברור')) {
        return 'אשמח להסביר טוב יותר. תוכל לשאול בצורה ספציפית יותר? למשל: "איפה נמצא ציון רשב"י?" או "איזה ציון מומלץ לרפואה?"';
    }

    // ===== IRRELEVANT QUESTIONS =====

    if (msg.includes('פוליטי') || msg.includes('ספורט') || msg.includes('מזג אוויר') ||
        msg.includes('קוד') || msg.includes('תכנות') || msg.includes('code') || msg.includes('מתכון')) {
        return 'אני מתמחה רק בשאלות על ציונים וקברי צדיקים בישראל. האם יש לך שאלה בנושא זה?';
    }

    // ===== SPECIFIC TOMB QUERIES =====

    // Rashbi - Rabbi Shimon Bar Yochai
    if (msg.includes('רשב') || msg.includes('שמעון בר יוחאי') || msg.includes('מירון') || msg.includes('ל"ג בעומר')) {
        return 'ציון רשב"י (רבי שמעון בר יוחאי) נמצא במירון, צפון ישראל.\n\n📍 מיקום: הר מירון, גליל עליון\n🙏 סגולות: ישועות כלליות, רפואה, זיווגים, ברכה והצלחה\n♿ נגישות: מלאה לכיסאות גלגלים\n⏰ שעות: פתוח 24/7\n🚗 חניה: חניון גדול וחינמי\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // Rachel's Tomb
    if (msg.includes('רחל') || msg.includes('קבר רחל') || msg.includes('בית לחם')) {
        return 'קבר רחל אמנו נמצא בבית לחם.\n\n📍 מיקום: צומת בית לחם (ליד ירושלים)\n🙏 סגולות: זיווג, פוריות, ילדים, ישועות במיוחד לנשים\n♿ נגישות: מלאה לכיסאות גלגלים\n⏰ שעות: ראשון-חמישי 08:00-17:00, שישי 08:00-13:00\n🚗 חניה: חניון במקום\n⚠️ הערה: נדרש תאום ביטחוני מראש\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // Rambam - Maimonides
    if (msg.includes('רמב') || msg.includes('מימוניד') || msg.includes('משה בן מימון')) {
        return 'ציון הרמב"ם (רבי משה בן מימון) נמצא בטבריה.\n\n📍 מיקום: טבריה העתיקה, ליד כנרת\n🙏 סגולות: רפואה, חכמה, הצלחה בלימודים, פרנסה\n♿ נגישות: מלאה לכיסאות גלגלים\n⏰ שעות: פתוח 24/7\n💡 טיפ: מומלץ לבקר בבוקר המוקדם או בערב\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // Rabbi Meir Baal HaNes
    if (msg.includes('מאיר בעל הנס') || msg.includes('רבי מאיר') || (msg.includes('מאיר') && msg.includes('טבריה'))) {
        return 'ציון רבי מאיר בעל הנס נמצא בטבריה.\n\n📍 מיקום: טבריה, ליד כנרת\n🙏 סגולות: ישועות ונסים, פרנסה, הצלחה כלכלית\n♿ נגישות: מלאה\n⏰ שעות: פתוח כל היום\n💰 מנהג: נותנים צדקה לרבי מאיר בעל הנס\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // Baba Sali
    if (msg.includes('בבא סאלי') || msg.includes('אבוחצירא') || msg.includes('נתיבות')) {
        return 'ציון הבבא סאלי (רבי ישראל אבוחצירא) נמצא בנתיבות.\n\n📍 מיקום: נתיבות, דרום הארץ\n🙏 סגולות: ישועות כלליות, פרנסה, ברכות\n♿ נגישות: מלאה\n⏰ שעות: פתוח רוב היום\n🎉 הילולא: 4 בשבט\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // Baba Meir
    if (msg.includes('בבא מאיר') || msg.includes('יבנאל')) {
        return 'ציון הבבא מאיר נמצא ביבנאל.\n\n📍 מיקום: יבנאל, ליד הכינרת\n🙏 סגולות: ישועות, רפואה, פרנסה\n♿ נגישות: מלאה\n⏰ שעות: פתוח תמיד\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // Rav Kook
    if (msg.includes('הרב קוק') || msg.includes('רב קוק') || (msg.includes('קוק') && msg.includes('ירושלים'))) {
        return 'ציון הרב אברהם יצחק הכהן קוק נמצא בירושלים.\n\n📍 מיקום: הר הזיתים, ירושלים\n🙏 סגולות: רפואה, חכמה, התחזקות רוחנית\n♿ נגישות: מלאה\n⏰ שעות: פתוח ביום\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // Rabbi Nachman
    if (msg.includes('רבי נחמן') || msg.includes('אומן') || msg.includes('ברסלב')) {
        return 'ציון רבי נחמן מברסלב נמצא באומן, אוקראינה.\n\n📍 מיקום: אומן, אוקראינה (לא בישראל)\n🙏 סגולות: שמחה, ישועות, חיזוק באמונה\n⚠️ הערה: נמצא מחוץ לישראל, דורש נסיעה לחו"ל\n🎉 התקבצות גדולה: ראש השנה\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // ===== PRAYER PURPOSES =====

    // Marriage/Shidduch
    if (msg.includes('זיווג') || msg.includes('שידוך') || msg.includes('חתונה') || msg.includes('להתחתן')) {
        return 'לתפילה על זיווג, הציונים המומלצים ביותר:\n\n1️⃣ קבר רחל - בית לחם (הסגולה החזקה ביותר לזיווג)\n2️⃣ ציון רשב"י - מירון\n3️⃣ רבי מאיר בעל הנס - טבריה\n4️⃣ אוהל רחל - תל אביב (גם כן מאוד מומלץ)\n\nכולם נגישים לנכים ופתוחים לציבור.\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // Health/Healing
    if (msg.includes('רפואה') || msg.includes('בריאות') || msg.includes('חולה') || msg.includes('מחלה') || msg.includes('ריפוי')) {
        return 'לתפילה על רפואה ובריאות:\n\n1️⃣ ציון הרמב"ם - טבריה (סגולה מיוחדת לרפואה)\n2️⃣ ציון רשב"י - מירון\n3️⃣ הרב קוק - ירושלים\n4️⃣ רבי מאיר בעל הנס - טבריה\n\nכל המקומות נגישים ופתוחים לציבור.\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // Livelihood/Money
    if (msg.includes('פרנסה') || msg.includes('כסף') || msg.includes('עבודה') || msg.includes('כלכל') || msg.includes('השתכרות')) {
        return 'לתפילה על פרנסה והצלחה כלכלית:\n\n1️⃣ רבי מאיר בעל הנס - טבריה (סגולה חזקה במיוחד)\n2️⃣ הבבא סאלי - נתיבות\n3️⃣ ציון רשב"י - מירון\n4️⃣ הבבא מאיר - יבנאל\n\n💡 טיפ: נהוג לתת צדקה לרבי מאיר בעל הנס\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // Children/Fertility
    if (msg.includes('ילדים') || msg.includes('פוריות') || msg.includes('הריון') || msg.includes('להרות')) {
        return 'לתפילה על ילדים ופוריות:\n\n1️⃣ קבר רחל - בית לחם (הסגולה המפורסמת ביותר)\n2️⃣ ציון רשב"י - מירון\n3️⃣ רבי מאיר בעל הנס - טבריה\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // Success/Salvation
    if (msg.includes('הצלחה') || msg.includes('ישועה') || msg.includes('ברכה')) {
        return 'לתפילה על הצלחה וישועות כלליות:\n\n1️⃣ ציון רשב"י - מירון (ישועות כלליות)\n2️⃣ רבי מאיר בעל הנס - טבריה (ישועות ונסים)\n3️⃣ הבבא סאלי - נתיבות\n4️⃣ קבר רחל - בית לחם\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // Wisdom/Learning
    if (msg.includes('חכמה') || msg.includes('לימוד') || msg.includes('תורה') || msg.includes('בחינ')) {
        return 'לתפילה על חכמה והצלחה בלימודים:\n\n1️⃣ ציון הרמב"ם - טבריה (חכמה ולימוד)\n2️⃣ הרב קוק - ירושלים\n3️⃣ ציון רשב"י - מירון\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // ===== ACCESSIBILITY =====

    if (msg.includes('נכה') || msg.includes('נגישות') || msg.includes('כיסא גלגלים') || msg.includes('מוגבלות')) {
        if (msg.includes('זיווג')) {
            return 'ציונים נגישים לכיסאות גלגלים למטרת זיווג:\n\n✅ קבר רחל - בית לחם (נגישות מלאה)\n✅ ציון רשב"י - מירון (נגישות מלאה)\n✅ אוהל רחל - תל אביב (נגישות מלאה)\n✅ רבי מאיר בעל הנס - טבריה (נגישות מלאה)\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
        }
        return 'רוב הציונים המרכזיים בארץ נגישים לכיסאות גלגלים:\n\n✅ רשב"י - מירון\n✅ הרמב"ם - טבריה\n✅ קבר רחל - בית לחם\n✅ הרב קוק - ירושלים\n✅ רבי מאיר בעל הנס - טבריה\n✅ הבבא סאלי - נתיבות\n\nהאפליקציה מציינת נגישות לכל ציון במסך החיפוש.\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // ===== LOCATION/NAVIGATION QUERIES =====

    if (msg.includes('איפה') || msg.includes('מיקום') || msg.includes('כתובת') || msg.includes('איך מגיעים')) {
        return 'כדי למצוא מיקום מדויק של ציון:\n\n1️⃣ השתמש במסך "חפש ציון" כדי לחפש ציון ספציפי\n2️⃣ לחץ על "נווט" כדי לפתוח ניווט בגוגל מפות\n\nאו:\n\n3️⃣ השתמש במסך "הקרוב ביותר" כדי לראות את הציונים הקרובים אליך במפה\n\nהאפליקציה תציג את המיקום המדויק ותנווט אותך ישירות!';
    }

    // ===== CITY/REGION QUERIES =====

    if (msg.includes('טבריה')) {
        return 'ציונים מפורסמים בטבריה ובסביבתה:\n\n📍 ציון הרמב"ם\n📍 רבי מאיר בעל הנס\n📍 רבי עקיבא\n📍 רבי יוחנן בן זכאי\n\nטבריה היא אחת מארבע הערים הקדושות ומרכזת ציונים רבים.\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    if (msg.includes('ירושלים')) {
        return 'ציונים מרכזיים בירושלים:\n\n📍 הרב קוק - הר הזיתים\n📍 הר הזיתים - ציונים רבים\n📍 קברי צדיקים נוספים ברחבי העיר\n\nירושלים היא העיר הקדושה ביותר ומכילה ציונים רבים.\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    if (msg.includes('צפת')) {
        return 'ציונים מפורסמים בצפת:\n\n📍 האר"י הקדוש\n📍 רבי יוסף קארו\n📍 עוד ציונים רבים בעיר העתיקה\n\nצפת היא אחת מארבע הערים הקדושות ומרכז הקבלה.\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    if (msg.includes('צפון') || msg.includes('גליל')) {
        return 'ציונים מרכזיים בצפון הארץ:\n\n📍 רשב"י - מירון\n📍 ציוני צפת - האר"י, רבי יוסף קארו ועוד\n📍 הבבא מאיר - יבנאל\n📍 רבי מאיר בעל הנס - טבריה\n\nהצפון עשיר בציונים קדושים!\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    if (msg.includes('דרום') || msg.includes('נגב')) {
        return 'ציונים בדרום הארץ:\n\n📍 הבבא סאלי - נתיבות\n📍 ציונים נוספים באזור באר שבע ונתיבות\n\n(המלצה זו לא מהווה תחליף לייעוץ רבני)';
    }

    // ===== PRACTICAL QUESTIONS =====

    if (msg.includes('שעות') || msg.includes('פתיחה') || msg.includes('סגור') || msg.includes('פתוח')) {
        return 'שעות פתיחה משתנות בין ציונים:\n\n⏰ רוב הציונים: פתוחים 24/7 (רשב"י, רמב"ם, רבי מאיר)\n⏰ קבר רחל: ראשון-חמישי 08:00-17:00, שישי 08:00-13:00\n\n💡 טיפ: מומלץ לבדוק בחיפוש את הציון הספציפי לפרטים מדויקים.';
    }

    if (msg.includes('חניה') || msg.includes('חנייה')) {
        return 'רוב הציונים המרכזיים כוללים חניה:\n\n🚗 רשב"י במירון - חניון גדול וחינמי\n🚗 קבר רחל - חניון במקום\n🚗 רמב"ם בטבריה - חניה בסביבה\n\nהאפליקציה מציגה מידע על חניה לכל ציון.';
    }

    if (msg.includes('אוטובוס') || msg.includes('תחבורה ציבורית')) {
        return 'רוב הציונים המרכזיים נגישים בתחבורה ציבורית:\n\n🚌 מומלץ להשתמש באפליקציית "מוביט" או "גוגל מפות" לבדיקת קווי אוטובוס\n🚗 אפשר גם להשתמש בכפתור "נווט" באפליקציה לניווט מדויק';
    }

    // ===== HISTORICAL/RELIGIOUS QUESTIONS =====

    if (msg.includes('היסטוריה') || msg.includes('סיפור') || msg.includes('למי זה')) {
        return 'לכל ציון יש היסטוריה ייחודית. ציין את שם הציון או הצדיק שמעניין אותך ואספר לך עליו!\n\nלמשל: "ספר לי על רשב"י" או "מי היה הרמב"ם"';
    }

    if (msg.includes('הילולא') || msg.includes('יום פטירה')) {
        return 'ימי הילולא מרכזיים:\n\n📅 ל"ג בעומר - רשב"י במירון\n📅 20 בטבת - הרמב"ם בטבריה\n📅 4 בשבט - הבבא סאלי בנתיבות\n\nבימים אלה מגיעים אלפי מבקרים לציונים.';
    }

    // ===== APP FEATURES =====

    if (msg.includes('איך משתמשים') || msg.includes('הוראות שימוש') || msg.includes('מדריך')) {
        return 'המדריך לשימוש באפליקציה:\n\n🔍 "חפש ציון" - חפש ציון לפי שם\n📍 "הקרוב ביותר" - ראה ציונים קרובים אליך\n🗺️ "נווט" - פתח ניווט בגוגל מפות\n🤖 "עוזר AI" - שאל שאלות (זה אני!)\n\nפשוט נווט בין המסכים ותמצא את מה שאתה צריך!';
    }

    if (msg.includes('פרימיום') || msg.includes('premium')) {
        return 'גרסת הפרימיום כוללת:\n\n⚡ מענה תוך שעה\n🤖 AI מתקדם יותר\n⏰ תזכורות חכמות\n📊 השוואת ציונים\n🎁 פרסום חינם חודש ראשון\n\nמחיר: רק 9.90 ₪!\n\nעבור למסך "פרימיום" לפרטים נוספים.';
    }

    // ===== MULTIPLE QUESTIONS =====

    if (msg.includes('כמה') && (msg.includes('ציונים') || msg.includes('קברים'))) {
        return 'באפליקציה מאות ציונים מכל רחבי הארץ!\n\n💡 אפשר לראות את כולם במסך "חפש ציון" או למצוא את הקרובים אליך ב"הקרוב ביותר".\n\nמה תרצה לחפש?';
    }

    if (msg.includes('הכי קרוב') || msg.includes('הכי מומלץ')) {
        return 'כדי למצוא את הציון הקרוב אליך:\n\n1️⃣ לך למסך "הקרוב ביותר"\n2️⃣ האפליקציה תמצא אוטומטית את הציונים הקרובים\n\nאם אתה מחפש המלצה לפי מטרה - פשוט ספר לי מה המטרה (זיווג, רפואה, פרנסה וכו\')';
    }

    // Default response with variations to avoid repetition
    const defaultResponses = [
        'אני כאן לעזור בשאלות על ציונים וקברי צדיקים בישראל.\n\n🔎 אפשר לשאול על:\n• מיקומים ספציפיים\n• סגולות ותפילות\n• נגישות\n• שעות פתיחה\n• המלצות לפי מטרה\n\nמה תרצה לדעת?',
        'שמח לעזור! תוכל לשאול אותי:\n\n📍 "איפה נמצא ציון X?"\n🙏 "איזה ציון מומלץ לזיווג/רפואה/פרנסה?"\n♿ "אילו ציונים נגישים?"\n⏰ "מה שעות הפתיחה של...?"\n\nפשוט שאל!',
        'אני מומחה בציונים וקברי צדיקים בישראל.\n\nנסה לשאול שאלות כמו:\n• "ספר לי על רשב"י"\n• "איזה ציון מומלץ לרפואה?"\n• "מה יש בטבריה?"\n• "איך מגיעים לקבר רחל?"\n\nמה מעניין אותך?'
    ];

    // Return a random default response to add variety
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
};

const AIChatDialog = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: 'שלום! אני עוזר AI של myTzadik. אני כאן לעזור לך בכל שאלה הקשורה לציונים וקברי צדיקים. איך אוכל לעזור לך היום?'
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSendMessage = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userMessage = inputValue.trim();
        setInputValue('');

        // Add user message to chat
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);

        // Simulate AI thinking delay
        setTimeout(() => {
            const aiMessage = getMockAIResponse(userMessage);
            setMessages(prev => [...prev, { role: 'assistant', content: aiMessage }]);
            setIsLoading(false);
        }, 800); // Small delay to simulate real AI

        /* Original OpenAI API code (commented out for demo):
        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: 'gpt-3.5-turbo',
                    messages: [
                        {
                            role: 'system',
                            content: `אתה עוזר AI עבור אפליקציית myTzadik...`
                        },
                        ...messages.map(msg => ({
                            role: msg.role,
                            content: msg.content
                        })),
                        {
                            role: 'user',
                            content: userMessage
                        }
                    ],
                    temperature: 0.7,
                    max_tokens: 300
                })
            });

            if (!response.ok) {
                throw new Error('API request failed');
            }

            const data = await response.json();
            const aiMessage = data.choices[0].message.content;
            setMessages(prev => [...prev, { role: 'assistant', content: aiMessage }]);
        } catch (error) {
            console.error('Error calling OpenAI:', error);
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: 'מצטער, אירעה שגיאה. אנא נסה שוב מאוחר יותר.'
            }]);
        } finally {
            setIsLoading(false);
        }
        */
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    if (!isOpen) return null;

    return (
        <div
            onClick={onClose}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0,0,0,0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 2000,
                padding: '20px',
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    background: 'white',
                    borderRadius: 20,
                    maxWidth: '700px',
                    width: '100%',
                    height: '80vh',
                    maxHeight: '700px',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                    overflow: 'hidden',
                }}
            >
                {/* Header */}
                <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    padding: '20px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <FaRobot size={28} color="white" />
                        <div>
                            <h2 style={{
                                fontSize: '1.5rem',
                                fontWeight: 700,
                                color: 'white',
                                margin: 0,
                            }}>
                                עוזר AI - גרסת בטא
                            </h2>
                            <p style={{
                                fontSize: '0.85rem',
                                color: 'rgba(255,255,255,0.9)',
                                margin: 0,
                            }}>
                                שאל שאלות על ציונים וקברי צדיקים
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'rgba(255,255,255,0.2)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: 36,
                            height: 36,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'background 0.2s',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                    >
                        <FaTimes size={20} />
                    </button>
                </div>

                {/* Beta Warning */}
                <div style={{
                    background: '#fff3cd',
                    padding: '12px 24px',
                    borderBottom: '1px solid #ffc107',
                }}>
                    <p style={{
                        margin: 0,
                        fontSize: '0.85rem',
                        color: '#856404',
                        textAlign: 'center',
                    }}>
                        ⚠️ זוהי גרסת בטא לדוגמה בלבד. התשובות מסופקות על ידי AI ואינן תחליף לייעוץ רבני.
                    </p>
                </div>

                {/* Messages */}
                <div style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16,
                    background: '#f8f9fc',
                }}>
                    {messages.map((msg, idx) => (
                        <div
                            key={idx}
                            style={{
                                display: 'flex',
                                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                            }}
                        >
                            <div
                                style={{
                                    maxWidth: '75%',
                                    padding: '12px 16px',
                                    borderRadius: 16,
                                    background: msg.role === 'user'
                                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                        : 'white',
                                    color: msg.role === 'user' ? 'white' : '#333',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                    fontSize: '0.95rem',
                                    lineHeight: 1.5,
                                    textAlign: 'right',
                                }}
                            >
                                {msg.content}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                            <div style={{
                                padding: '12px 16px',
                                borderRadius: 16,
                                background: 'white',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                color: '#666',
                            }}>
                                <div style={{ display: 'flex', gap: 6 }}>
                                    <span style={{ animation: 'pulse 1.4s infinite' }}>●</span>
                                    <span style={{ animation: 'pulse 1.4s infinite 0.2s' }}>●</span>
                                    <span style={{ animation: 'pulse 1.4s infinite 0.4s' }}>●</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Input */}
                <div style={{
                    padding: '16px 24px',
                    borderTop: '1px solid #e8eaf6',
                    background: 'white',
                }}>
                    <div style={{
                        display: 'flex',
                        gap: 12,
                        alignItems: 'flex-end',
                    }}>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="הקלד את שאלתך כאן..."
                            disabled={isLoading}
                            style={{
                                flex: 1,
                                padding: '12px 16px',
                                borderRadius: 12,
                                border: '2px solid #e8eaf6',
                                fontSize: '0.95rem',
                                outline: 'none',
                                transition: 'border-color 0.2s',
                                textAlign: 'right',
                            }}
                            onFocus={(e) => e.currentTarget.style.borderColor = palette.value.primary.main}
                            onBlur={(e) => e.currentTarget.style.borderColor = '#e8eaf6'}
                        />
                        <button
                            onClick={handleSendMessage}
                            disabled={!inputValue.trim() || isLoading}
                            style={{
                                padding: '12px 20px',
                                borderRadius: 12,
                                border: 'none',
                                background: inputValue.trim() && !isLoading
                                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                    : '#ccc',
                                color: 'white',
                                cursor: inputValue.trim() && !isLoading ? 'pointer' : 'not-allowed',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                fontWeight: 600,
                                transition: 'transform 0.2s',
                            }}
                            onMouseEnter={(e) => {
                                if (inputValue.trim() && !isLoading) {
                                    e.currentTarget.style.transform = 'scale(1.05)';
                                }
                            }}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <FaPaperPlane />
                            שלח
                        </button>
                    </div>
                </div>
            </div>

            <style>
                {`
                    @keyframes pulse {
                        0%, 100% { opacity: 0.3; }
                        50% { opacity: 1; }
                    }
                `}
            </style>
        </div>
    );
};

export default AIChatDialog;
