import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Categories from "../components/Categories";
import Products from "../components/Products";
import Footer from "../components/Footer";
import Coupons from "../components/Coupons";

const Home = () => {
  return (
    
      <div className="max-w-7xl mx-auto">
        <Banner />
        <Categories />
        <Products />
      </div>
    
  );
};

export default Home;
