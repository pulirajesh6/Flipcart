import "./CategoryMenu.css";

function CategoryMenu() {
  const categories = [
    { name: "Mobiles", icon: "📱" },
    { name: "Books", icon: "📚" },
    { name: "Skincare", icon: "🧴" },
    { name: "Electronics", icon: "💻" },
    { name: "Fashion", icon: "👕" },
    { name: "Home", icon: "🏠" },
  ];

  return (
    <div className="category-menu">
      {categories.map((category) => (
        <div key={category.name} className="category-item">
          <span className="category-icon">{category.icon}</span>
          <span className="category-name">{category.name}</span>
        </div>
      ))}
    </div>
  );
}

export default CategoryMenu;