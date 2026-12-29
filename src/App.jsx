
// import { Routes, Route } from "react-router-dom";

// import {
//   Header,
//   Footer,
//   FloatingContact,
//   ScrollManager,
// } from "./components/Layout";

// import Home from "./pages/Home";
// import About from "./pages/About";
// import Services from "./pages/Services";
// import Contact from "./pages/Contact";
// import Legal from "./pages/Legal";

// export default function App() {
//   return (
//     <>
//       <ScrollManager />

//       <a className="skip-link" href="#main-content">
//         Skip to content
//       </a>

//       <Header />

//       <main id="main-content">
//         <Routes>
//           <Route path="/" element={<Home />} />

//           <Route path="/about" element={<About />} />

//           <Route path="/services" element={<Services />} />

//           <Route path="/contact" element={<Contact />} />

//           <Route
//             path="/privacy"
//             element={<Legal type="privacy" />}
//           />

//           <Route
//             path="/terms"
//             element={<Legal type="terms" />}
//           />

//           <Route
//             path="*"
//             element={
//               <div style={{ padding: "100px 20px", textAlign: "center" }}>
//                 <h1>404 - Page Not Found</h1>
//                 <p>The page you're looking for doesn't exist.</p>
//                 <a href="/">Return Home</a>
//               </div>
//             }
//           />
//         </Routes>
//       </main>

//       <Footer />

//       <FloatingContact />
//     </>
//   );
// }

import { Routes, Route } from "react-router-dom";

import {
  Header,
  Footer,
  FloatingContact,
  ScrollManager,
} from "./components/Layout";

import Home from "./pages/Home";
import About from "./pages/About";
import Leadership from "./pages/Leadership";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Legal from "./pages/Legal";

export default function App() {
  return (
    <>
      <ScrollManager />

      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Company information */}
          <Route path="/about" element={<About />} />

          {/* Founder information */}
          <Route
            path="/about/leadership"
            element={<Leadership />}
          />

          <Route path="/services" element={<Services />} />

          <Route path="/contact" element={<Contact />} />

          <Route
            path="/privacy"
            element={<Legal type="privacy" />}
          />

          <Route
            path="/terms"
            element={<Legal type="terms" />}
          />

          <Route
            path="*"
            element={
              <div style={{ padding: "100px 20px", textAlign: "center" }}>
                <h1>404 - Page Not Found</h1>
                <p>The page you're looking for doesn't exist.</p>
                <a href="/">Return Home</a>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />

      <FloatingContact />
    </>
  );
}
