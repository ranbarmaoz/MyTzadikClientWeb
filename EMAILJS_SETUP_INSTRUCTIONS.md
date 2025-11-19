# הוראות הגדרת EmailJS - שליחת מיילים ממסך צור קשר

## סקירה כללית
EmailJS הוא שירות שמאפשר לשלוח מיילים ישירות מהאפליקציה שלך בצד הלקוח, בלי צורך בשרת Backend.

---

## שלב 1: הרשמה ל-EmailJS

1. היכנס לאתר: [https://www.emailjs.com/](https://www.emailjs.com/)
2. לחץ על **Sign Up** (הרשמה)
3. הירשם באמצעות Google או Email
4. אשר את כתובת המייל שלך

---

## שלב 2: חיבור חשבון Gmail שלך

1. בדף הבית של EmailJS, לחץ על **Email Services** בתפריט הצד
2. לחץ על **Add New Service**
3. בחר **Gmail** מהרשימה
4. תינתן אפשרות להתחבר עם חשבון Google שלך
5. **חשוב**: התחבר עם חשבון ה-Gmail שלך **myzadik@gmail.com**
6. אשר את ההרשאות שנדרשות
7. שים לב ל-**Service ID** שנוצר - תצטרך אותו בהמשך
8. לחץ על **Create Service**

---

## שלב 3: יצירת Email Template (תבנית מייל)

1. לחץ על **Email Templates** בתפריט הצד
2. לחץ על **Create New Template**
3. תראה עורך תבניות - ערוך את התבנית כך:

### הגדרות התבנית:

**Template Name:** Contact Form MyTzadik

**Subject (בשדה Subject):**
```
{{subject}}
```

**Content (בשדה תוכן המייל):**
```
פנייה חדשה מאפליקציה MyTzadik

שם השולח: {{from_name}}
מייל השולח: {{from_email}}

הודעה:
{{message}}

---
הודעה זו נשלחה מטופס צור קשר באפליקציה MyTzadik
```

4. **חשוב מאוד**: בחלק העליון של העורך, בשדה **To Email**, הכנס:
```
{{to_email}}
```
   או לחלופין שנה אותו ישירות ל-`myzadik@gmail.com`

5. שמור את ה-**Template ID** - תצטרך אותו בהמשך
6. לחץ על **Save**

---

## שלב 4: קבלת Public Key

1. לחץ על **Account** בתפריט הצד
2. תראה את ה-**Public Key** (או **API Key**)
3. העתק את המפתח הזה

---

## שלב 5: עדכון קובץ .env

עכשיו שיש לך את כל המפתחות, פתח את הקובץ `.env` בפרויקט ועדכן את השורות הבאות:

```env
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_xxxxxxx
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key_here
```

**החלף את הערכים הבאים:**
- `service_xxxxxxx` - ה-Service ID שקיבלת בשלב 2
- `template_xxxxxxx` - ה-Template ID שקיבלת בשלב 3
- `your_public_key_here` - ה-Public Key שקיבלת בשלב 4

---

## שלב 6: הפעלה מחדש של האפליקציה

לאחר עדכון קובץ ה-.env, **חייב** להפעיל מחדש את שרת הפיתוח:

1. עצור את השרת (Ctrl+C בטרמינל)
2. הפעל שוב:
```bash
npm start
```

---

## בדיקה

1. היכנס לאפליקציה
2. נווט למסך "צור קשר"
3. מלא את הטופס
4. לחץ על "שלח הודעה" (הכפתור הכחול)
5. בדוק את תיבת המייל **myzadik@gmail.com** - אמורה להגיע הודעה חדשה!

---

## טיפים וטריקים

### מכסת החינם
EmailJS מציע 200 מיילים חינם בחודש. לצורכי האפליקציה שלך זה אמור להספיק.

### אבטחה
המפתחות ב-.env הם בצד הלקוח ונגישים לכולם. EmailJS מאפשר להגדיר הגבלות לפי domain ו-captcha במידת הצורך.

### דומיינים מאושרים
בהגדרות EmailJS תוכל להגביל שליחת מיילים רק מדומיין ספציפי (למשל רק מהדומיין שלך).

---

## פתרון בעיות נפוצות

### המייל לא מגיע
1. בדוק שעדכנת נכון את כל 3 המפתחות ב-.env
2. וודא שהפעלת מחדש את שרת הפיתוח
3. בדוק ב-Console של הדפדפן אם יש שגיאות
4. וודא שחשבון Gmail מחובר נכון ב-EmailJS

### השירות לא עובד
1. היכנס ל-EmailJS Dashboard
2. בדוק ש-Service מחובר ופעיל (סימן ירוק)
3. נסה לשלוח Test Email מתוך EmailJS לוודא שהכל תקין

### הודעת שגיאה "Failed to send"
זה אומר שיש בעיה עם המפתחות או עם ההגדרות ב-EmailJS. בדוק שוב את כל השלבים.

---

## תמיכה
אם נתקלת בבעיות, בקר ב:
- [EmailJS Documentation](https://www.emailjs.com/docs/)
- [EmailJS Support](https://www.emailjs.com/docs/introduction/faq/)
