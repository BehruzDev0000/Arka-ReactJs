import MainButton from "../../components/MainButton/MainButton";
import Product from "../../components/Products/Product";

function Products() {
  return (
    <section className="bg-[#EEEEEE] pb-[120px]">
      <div className="containers">
        <div className="flex items-center justify-between py-[57px]">
          <h2 className="text-[#011F3A] text-[32px]">
            Products you can customize
          </h2>

          <MainButton content="Browse all products" bg="#3D5675" color="#FFFFFF" />
        </div>

        <Product />

        <div className="mx-auto flex items-center justify-start mt-[46px] gap-[16px] max-w-[385px]">
          <span className="font-bold text-[15px] leading-[24px] text-[#A1A1A1]">
            Need unbranded stock items?
          </span>

          <MainButton content="Shop stock" color="#3D5675" bg="#FFFFFF" />
        </div>
      </div>
    </section>
  );
}

export default Products;
