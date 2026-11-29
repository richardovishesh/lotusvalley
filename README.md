# Lotus Valley School — Website

Viram Nagar, Bas Nanag (Ajari Kalan) mein Lotus Valley School ki website.

**Pages:** Home · Admission (3% chhoot) · Videos & Gallery · Discipline & Etiquette

## Folder mein kya kahan hai

| Kya | Kahan |
|---|---|
| Pages ka text | `src/*.html` (header aur footer ke liye `src/_layout.html`) |
| Design (rang, fonts) | `assets/styles.css` |
| Videos ki list | `assets/videos.js` |
| Photos / video | `assets/img/`, `assets/video/` |
| Admission form ka backend | `api/admission.js` |
| Google Sheet script | `apps-script/Code.gs` |

Text badalne ke baad `python3 build.py` chalao. Isse root mein `index.html`, `admission.html` waghera dobara ban jaate hain. Phir commit aur push karo, Vercel apne aap update kar dega.

## 1. Vercel pe live karna (pehli baar, lagbhag 5 minute)

1. [vercel.com](https://vercel.com) pe GitHub se sign in karo.
2. **Add New → Project** dabao, `lotus-valley-school` repo chuno aur **Import** karo.
3. Framework Preset mein **Other** chuno. Build command khaali chhodo. **Deploy** dabao.
4. Website `https://<naam>.vercel.app` pe live ho jaayegi.

## 2. Admission form ko Google Sheet se jodna

1. Google Drive mein ek nayi Google Sheet banao, naam rakho *Lotus Valley Admissions*.
2. Sheet mein **Extensions → Apps Script** kholo. Wahan pehle se jo code hai use hata do, aur `apps-script/Code.gs` ka poora code paste kar do.
3. Line `const SECRET = '...'` mein apni koi lambi secret line likho, jaise `lotus-2027-xyz-98765`.
4. **Deploy → New deployment** pe jao, type **Web app** chuno. *Execute as:* **Me**, *Who has access:* **Anyone**. **Deploy** dabao aur jo permission maange wo de do.
5. Jo **Web app URL** milega, use copy kar lo.
6. Vercel mein **Project → Settings → Environment Variables** kholo aur ye do variables daalo:
   - `SHEET_WEBHOOK_URL` = upar copy kiya hua Web app URL
   - `SHEET_SECRET` = wahi secret line jo step 3 mein likhi thi
7. Vercel mein **Deployments** pe jao aur latest deployment ko **Redeploy** karo.

Iske baad har form entry *Admissions* tab mein aayegi: time, child's name, class, parent, mobile, village aur discount code. Jab tak Sheet nahi judi hai, tab bhi form chalega. Bas parent ko "WhatsApp pe bhejein" dabane ko kaha jaayega.

## 3. Apna domain jodna (jaise lotusvalleyschool.in)

1. Domain GoDaddy ya Hostinger se khareedo.
2. Vercel mein **Project → Settings → Domains** pe domain add karo, aur jo DNS records Vercel bataye wo domain provider ke yahan daal do.
3. `build.py` mein `SITE = "https://lotusvalleyschool.in"` kar do, phir build chalao aur push karo.

## YouTube video jodna

`assets/videos.js` mein jis video ka link jodna hai, uske `yt: ''` mein YouTube ID daal do. Jaise link `youtube.com/watch?v=abc123XYZ` hai, to `yt: 'abc123XYZ'` likhna hai. Video us card mein seedha chalne lagega.
