# Expenny 💸

**The Subscription Tracker**: measure, analyse and track all your subscriptions in one place.

🔗 **Live demo:** [expenny-subscriptiontracker.netlify.app](https://expenny-subscriptiontracker.netlify.app/)

---

## ✨ Features

- 🔐 **User authentication**: sign up and log in with Firebase Auth
- 📊 **Subscription analytics**: total monthly cost, total yearly cost and average monthly spending
- 🏆 **Insights**: top spending category, most expensive subscription and upcoming billing count
- 📋 **Manage subscriptions**: add subscriptions and see their status (Active)
- ⚡ **Real-time sync**: data stored in Cloud Firestore
- 🆓 Free to use, no credit card required

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI | React 19, FantaCSS |
| Auth | Firebase Authentication |
| Database | Cloud Firestore |
| Hosting | Netlify |

## 📁 Project Structure

```
app/          → pages and routes (landing page, /dashboard)
components/   → reusable UI components (e.g. SubscriptionSummary)
context/      → AuthContext for global login state
utils/        → helper functions
firebase.js   → Firebase setup (Auth + Firestore)
```

## 🚀 Run Locally

1. **Clone the repo**
   ```bash
   git clone https://github.com/MahumKaunain/Expenny.git
   cd Expenny
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add your Firebase config.** Create a `.env` file in the root folder:
   ```env
   NEXT_PUBLIC_FIREBASE_APIKEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTHDOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECTID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGEBUCKET=your_project.firebasestorage.app
   NEXT_PUBLIC_FIREBASE_MESSAGINGSENDERID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APPID=your_app_id
   NEXT_PUBLIC_FIREBASE_MEASUREMENTID=your_measurement_id
   ```

4. **Start the dev server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## 🌐 Deployment

Deployed on **Netlify** with these settings:
- Build command: `npm run build`
- Publish directory: `.next`
- Add all `NEXT_PUBLIC_FIREBASE_*` variables in Netlify → Environment variables
- Add `SECRETS_SCAN_OMIT_KEYS` listing those same variable names (they are public by design, so Netlify's secret scan shouldn't block them)

## 👩‍💻 Author

**Mahum Kaunain**: [GitHub](https://github.com/MahumKaunain)
