import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home.jsx";
import BookingForm from "./components/BookingForm.jsx";
import CarFilter from "./components/CarFilter.jsx";
import CarList from "./components/CarList.jsx";
import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx";

function App() {
  return (
   
      <BrowserRouter>
        <Navbar />
       
        

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cars" element={<CarList />} />
          <Route path="/filter" element={<CarFilter />} />
         <Route path="/booking" element={<BookingForm />} />


        </Routes>
        
 
        <Footer />
      </BrowserRouter>
    
  );
}

export default App;
