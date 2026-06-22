import Nav from "./component/nav/Nav";
import { BrowserRouter } from "react-router-dom";
import Router from "./Router";
import Footer from "./component/footer/Footer";
export default function App() {
  return (
    <>
      <BrowserRouter>
        <Nav />
        <main>
          <Router></Router>
        </main>
        <Footer/>
      </BrowserRouter>
    </>
  );
}
