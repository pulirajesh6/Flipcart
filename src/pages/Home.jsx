import Navbar from "../components/Navbar";
import CategoryMenu from "../components/CategoryMenu";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

function Home() {
  const products = [
    {
      id: 1,
      title: "Samsung Galaxy S24",
      price: 64999,
      rating: 4.6,
      image: "https://via.placeholder.com/150?text=Galaxy+S24",
    },
    {
      id: 2,
      title: "Atomic Habits Book",
      price: 499,
      rating: 4.8,
      image: "https://via.placeholder.com/150?text=Atomic+Habits",
    },
    {
      id: 3,
      title: "Minimalist Sunscreen",
      price: 399,
      rating: 4.5,
      image: "https://via.placeholder.com/150?text=Sunscreen",
    },
  ];

  return (
    <div>
      <Navbar />
      <CategoryMenu />
      <div style={{ display: "flex", gap: "20px", padding: "20px", flexWrap: "wrap" }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            rating={product.rating}
            image={product.image}
          />
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default Home;