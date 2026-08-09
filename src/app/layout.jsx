

import Footer from "./components/footer";
import Header from "./components/header";
import ConditionalFooter from "./Condentionalfooter";
import "./globals.css";


export const metadata = {
  title: "Resilient Institute ",
  description: "Resilient institute provide the best hydraulic learning ",
  keywords: "Internship, Training, hydraulic institute, institute of hydraulic in gamharia-jharkhand",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        
      
        <Header/>
          
        
        {children}

        
       
        <ConditionalFooter/>
      </body>
    </html>
  );
}
