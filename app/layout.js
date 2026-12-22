import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./fanta.css";
import Head from "./Head";
import Link from "next/link";
import GoTo from "@/components/GoTo";
import { AuthProvider } from "@/context/AuthContext";

export const metadata = {
  title: "Expenny · The Subscription Tracker",
  description: "Track all your subscription analytics!",
};

export default function RootLayout({ children }) {
  const header = (
    <header>
      <div>
        <Link href={'/'}>
          <h1 className="text-gradient">Expenny</h1>
        </Link>
        <p>The Subscription Tracker</p>
      </div>
      <GoTo />
    </header>
  )

  const footer = (
  <footer>
    <div className="hard-line" />
    <div className="footer-content">
      <div className="footer-links">
        <p>
          Facing issues?{" "}
          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=skaunain2005@gmail.com&su=Expenny%20Support"
  target="_blank"
  rel="noopener noreferrer"
>
            Get help
          </a>
        </p>

        <p>
          Suggestions for improvement?{" "}
          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=skaunain2005@gmail.com&su=Expenny%20Feedback"
  target="_blank"
  rel="noopener noreferrer"
>
            Share feedback
          </a>
        </p>
      </div>
    </div>
  </footer>
)

  return (
    <html lang="en">
      <Head />
      <AuthProvider>
        <body >
          {header}
          <div className="full-line" />
          <main>
            {children}
          </main>
          {footer}
        </body>
      </AuthProvider>
    </html>
  );
}