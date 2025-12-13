import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import Fixed from "@/components/Fixed/Fixed";
import Context from "@/Provider/Context";
import QueryProvider from "@/components/QueryClient/QueryProvider";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "JBR Digital — حلول تقنية وتصميم احترافية",
  description: "شركة JBR Digital تقدم خدمات تصميم المواقع، التطبيقات، الهوية البصرية، التسويق الرقمي، وإدارة المشاريع. خبرة في تقديم حلول مبتكرة للشركات في مصر والسعودية.",
  keywords: [
    "JBR Digital",
    "تصميم مواقع",
    "برمجة",
    "تسويق رقمي",
    "شركات تطوير",
    "سيو",
    "تصميم تطبيقات",
    "هوية بصرية"
  ],
  openGraph: {
    title: "JBR Digital — حلول تقنية وتصميم احترافية",
    description: "حلول متكاملة للشركات تشمل المواقع، التطبيقات، الهوية البصرية، التقنية والتسويق.",
    siteName: "JBR Digital",
    images: [
      {
        url:"../../public/logo.jpg",
        width: 1200,
        height: 630,
        alt: "JBR Digital"
      },
    ],
    locale: "ar_EG",
    type: "website",
  }
};


export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Toaster/>
        <QueryProvider>

       
       <Context>
         <Header/>
   <Fixed>
         {children}
   </Fixed>
        <Footer/>
       </Context>
        </QueryProvider>
      </body>
    </html>
  );
}
