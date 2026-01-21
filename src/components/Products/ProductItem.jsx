function ProductItem({ title, text, date, price, image }) {
  const hasMeta = Boolean(date || price);

  return (
    <div className="border-r border-b border-[#EDEDED]">
      <div>
        <img src={image} width={398} height={302} alt={title} />
      </div>

      <div className="px-[24px] pt-[24px]">
        <h2 className="text-[#011F3A] text-[18px]">{title}</h2>

        <div className="mt-[8px] flex items-center justify-between gap-4">
          <div className="max-w-[209px]">
            <p className="text-[#777777] text-[15px] leading-[24px]">{text}</p>
          </div>

          {hasMeta && (
            <div className="flex flex-col items-end">
              {date && (
                <span className="text-[#A1A1A1] text-[15px] leading-[24px]">
                  {date}
                </span>
              )}
              {price && (
                <span className="text-[#A1A1A1] text-[15px] leading-[24px]">
                  {price}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductItem;
