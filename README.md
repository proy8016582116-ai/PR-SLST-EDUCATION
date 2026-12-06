# প্রসেনজিৎ রায় — WBSLST Education (Code-10) Pro (v7)

## নতুন ৩টি ইঞ্জিনিয়ারিং আপগ্রেড
1. **মডুলার ডেটা লেজি-লোডিং (`data/`):** মূল প্রশ্ন ব্যাংক, ই-বুক, ওয়ান-লাইনার ও XI–XII ডেটা আলাদা JSON ফাইলে ভাগ করা হয়েছে যাতে অ্যাপটি দ্রুত লোড হয় ও অফলাইনে ক্যাশ থাকে।
2. **ক্লাউড সিঙ্ক (Firebase REST) ও ফুল ব্যাকআপ:** মেনু ড্রয়ারের **☁️ ক্লাউড সিঙ্ক ও JSON ব্যাকআপ** থেকে আপনার ফ্রি Firebase Realtime DB URL ও সিক্রেট আইডি দিয়ে ফোন-ল্যাপটপ সিঙ্ক করতে পারবেন।
3. **Android TWA ফুল-স্ক্রিন (`.well-known/assetlinks.json`):** PWABuilder থেকে Android প্যাকেজ তৈরির সময় প্রাপ্ত SHA-256 fingerprint-টি `.well-known/assetlinks.json` ফাইলে বসিয়ে Commit করলেই ব্রাউজার অ্যাড্রেস বার ছাড়া ফুল-স্ক্রিন Android অ্যাপ চলবে।

## GitHub Pages-এ আপলোডের নিয়ম
এই ZIP আনজিপ করে `index.html`, `app.js`, `sw.js`, `manifest.json`, `data/` ফোল্ডার, `.well-known/` ফোল্ডার, আইকন ও `.nojekyll` ফাইলগুলো সরাসরি `PR-SLST-EDUCATION` রিপোজিটরির রুটে আপলোড ও Commit করুন।
