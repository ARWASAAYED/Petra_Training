import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import { restoreAuth, getAuthFromLocalStorage } from "./store/slices/authSlice";

import "./App.css";
import Layout from "./components/layout/Layout";

import Register from "./pages/auth/customer/Register";
import ProviderRegister from "./pages/auth/provider/ProviderRegister";
import Login from "./pages/auth/customer/Login";
import ProviderLogin from "./pages/auth/provider/ProviderLogin";
import Home from "./pages/home/Home";
import Categories from "./pages/category/Categories";
import Services from "./pages/services/Services";
import ProviderDetail from "./pages/providerWebsite/ProviderDetail";
import Providers from "./pages/providerWebsite/Providers";
import ServiceDetail from "./pages/services/ServiceDetail";
import BookService from "./pages/booking/BookService";

function App() {
  const dispatch = useDispatch();

  // Restore auth state from localStorage on app load
  useEffect(() => {
    const savedAuth = getAuthFromLocalStorage();
    if (savedAuth) {
      dispatch(restoreAuth(savedAuth));
      console.log("✅ Auth restored from localStorage");
    }
  }, [dispatch]);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/services" element={<Services />} />
          <Route path="/service/:id" element={<ServiceDetail />} />
          <Route path="/book/:id" element={<BookService />} />
          <Route path="/provider/:id" element={<ProviderDetail />} />
          <Route path="/providers" element={<Providers />} />
          <Route path="/signup" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route path="/provider/signup" element={<ProviderRegister />} />
          <Route path="/provider/login" element={<ProviderLogin />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
