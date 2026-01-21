import ProductItem from "./ProductItem";
import {
  CustomTissue,
  CustomSticker,
  CustomBox,
  CustomTape,
  CustomPoly,
  CartonBox,
} from "../../assets/images/images";

function Product() {
  const products = [
    {
      id: 1,
      title: "Custom Carton Boxes",
      text: "Create a clean brand presentation with this custom carton box.",
      date: "Starting at:",
      price: "$10.44/unit",
      image: CartonBox,
    },
    {
      id: 2,
      title: "Custom Boxes",
      text: "A stylish and strong corrugated cardboard box.",
      date: null,
      price: null,
      image: CustomBox,
    },
    {
      id: 3,
      title: "Custom Poly Mailers",
      text: "A fully custom high quality self sealing poly mailer.",
      date: null,
      price: null,
      image: CustomPoly,
    },
    {
      id: 4,
      title: "Custom Tape",
      text: "High quality custom tape to seal your shipping boxes during delivery.",
      date: "Starting at:",
      price: "$12.16/unit",
      image: CustomTape,
    },
    {
      id: 5,
      title: "Custom Stickers",
      text: "Add personality to your packages with custom stickers.",
      date: "Starting at:",
      price: "$0.41/unit",
      image: CustomSticker,
    },
    {
      id: 6,
      title: "Custom Tissue Paper",
      text: "The perfect addition to branding your package.",
      date: "Starting at:",
      price: "$6.54/unit",
      image: CustomTissue,
    },
  ];

  return (
    <div className="grid grid-cols-3 grid-rows-2 bg-white">
      {products.map((product) => (
        <ProductItem
          key={product.id}
          title={product.title}
          text={product.text}
          date={product.date}
          price={product.price}
          image={product.image}
        />
      ))}
    </div>
  );
}

export default Product;
