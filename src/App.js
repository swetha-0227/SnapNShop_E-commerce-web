import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Search from './components/Search';
import Banner from './components/Banner';
import Categories from './components/Categories';
import Electronics from './components/Electronics';
import Footer from './components/Footer';

import ExplorePage from "./components/ExplorePage";
import CategoryPage from "./components/CategoryPage";
import ProductPage from "./components/ProductPage";
import NotFound from "./components/NotFound";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import SearchResults from "./components/SearchResults";
import Contact from "./components/Contact";
import "./App.css";

function Home() {
  return (
    <>
      <Banner />
      <Categories />
      <Electronics />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <Router>
        <Header />
        <Search />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/electronics" element={<ExplorePage />} />
          <Route path="/electronics/:category" element={<ExplorePage />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </Router>
    </AppProvider>
  );
}

export default App;