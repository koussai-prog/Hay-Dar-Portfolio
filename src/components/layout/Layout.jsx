import Navbar from "./Navbar/Navbar.jsx";
import Footer from "./Footer";

import Background from "./Background/Background";
import BackToTop from "../ui/BackToTop/BackToTop";
import ScrollProgress from "../ui/ScrollProgress/ScrollProgress";
import LoadingScreen from "../ui/LoadingScreen/LoadingScreen";
function Layout({ children }) {
  return (
    
    <>
     <LoadingScreen />
  <ScrollProgress />
 
        <Background />
      <Navbar />

      <main>
        {children}
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}

export default Layout;