import Home from "@/components/Home/Home";
export const metadata = {
  title: "شركة رقمية رائدة | تصميم مواقع، تطبيقات، جرافيك وتسويق",
  description: "شركتنا في السعودية ومصر تقدم حلول رقمية متكاملة من تصميم مواقع وتطبيقات الجوال وتصميم الجرافيك والتسويق الرقمي. تواصل معنا الآن!",
  keywords: ["تصميم مواقع", "تطبيقات جوال", "جرافيك", "تسويق رقمي", "شركة رقمية"],
  openGraph: {
    title: "شركة رقمية رائدة | تصميم مواقع، تطبيقات، جرافيك وتسويق",
    description: "شركتنا في السعودية ومصر تقدم حلول رقمية متكاملة من تصميم مواقع وتطبيقات الجوال وتصميم الجرافيك والتسويق الرقمي. تواصل معنا الآن!",
    
    siteName: "Digital Company",
    images: [
      {
        url:"../../public/logo.jpg",
        width: 800,
        height: 600,
        alt: "شركة رقمية رائدة",
      },
    ],
    locale: "ar_AR",
    type: "website",
  },
};

export default function Page() {
  return <Home />;
}
