import Product from "./components/Product/Product";
import Profile from "./components/Profile/Profile";
import Todo from "./components/Todo";


const products = [
  {
    name: "Apple",
    price: 1200.5,
    avatar: "https://i.pcmag.com/imagery/reviews/03Zr1IMIMcjkF0kN3zxL5dv-2.jpg",
    hasDiscount: true,
    discount: 10,
  },
  {
    name: "Samsung",
    price: 1800.5,
    avatar:
      "https://i.redd.it/samsung-laptops-are-not-really-as-popular-as-you-would-v0-gxb4ksyqj5fc1.jpg?width=1280&format=pjpg&auto=webp&s=2f7a6fc72ed875741d045c56188fe03e10c975ca",
    hasDiscount: false,
    discount: 5,
  },
  {
    name: "Asus Zenbook Duo",
    price: 3900.5,
    avatar:
      "https://m.media-amazon.com/images/I/71xZUkl5dyL._AC_UF350,350_QL80_.jpg",
    hasDiscount: true,
    discount: 10,
  },
];

export default function App() {

  let counter = 0;

  if (products.length === 0) return <h1>No Products found</h1>
  return (
    <div>

      {
        products.map((p) => (
          <Product
            key={++counter}
            product={p}
            no={counter}
          />
        ))
      }

      {/* <Todo /> */}
      {/* <Profile /> */}
    </div>
  )
}