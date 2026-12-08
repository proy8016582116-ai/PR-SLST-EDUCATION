# WBSLST Education (Code-10) Pro — Full-Stack Package

এই প্যাকেজে **Frontend + Backend + Database + JWT Authentication** সব একসাথে দেওয়া আছে:

## ১. Frontend (`frontend/` ফোল্ডার — GitHub Pages)
- `frontend/` ফোল্ডারের ভেতরের সব ফাইল (`index.html`, `app.js`, `sw.js`, `manifest.json`, আইকন, `.well-known/`, `.nojekyll`) সরাসরি আপনার `PR-SLST-EDUCATION` GitHub রিপোজিটরির রুটে আপলোড করুন।
- নেভিগেশন ড্রয়ারের **🔐 অ্যাকাউন্ট, লগইন ও সার্ভার সিঙ্ক** থেকে অফলাইনে লোকাল অ্যাকাউন্ট এবং অনলাইনে আপনার ব্যাকএন্ড সার্ভার—দুইভাবেই লগইন ও সিঙ্ক করা যাবে।

## ২. Backend + Database + Auth (`backend/` ফোল্ডার — Render / Local)
- **লোকাল কম্পিউটারে চালাতে:** `cd backend && npm install && npm start` (কোনো এক্সটার্নাল DB ছাড়াই অটোমেটিক `local_database.json` তৈরি হয়ে `http://localhost:4000`-এ চলবে)।
- **ফ্রি লাইভ ক্লাউড সার্ভার (Render + Supabase/Neon PostgreSQL):**
  1. `backend/` ফোল্ডারটি GitHub-এ পুশ করে [Render.com](https://render.com)-এ নতুন Web Service হিসেবে কানেক্ট করুন।
  2. ফ্রি PostgreSQL (`DATABASE_URL`) এবং `JWT_SECRET` সেট করুন—সার্ভার নিজে থেকেই `schema.sql` চালিয়ে `users` ও `user_progress` টেবিল তৈরি করে নেবে।
  3. লাইভ Render URL-টি অ্যাপের **🔐 অ্যাকাউন্ট ও সার্ভার সিঙ্ক** বক্সে পেস্ট করে লগইন করুন!
