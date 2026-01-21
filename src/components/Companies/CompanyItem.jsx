function CompanyItem({ item }) {
  return (
    <div className={`flex items-center gap-4 justify-start max-w-[${item.parentWidth}px]`}>
      <img
        src={item.logo}
        width={item.width}
        height={item.height}
        alt={item.alt} className={`w-[${item.width}px] h-[${item.height}px]`}
      />
      <strong className="text-[#A1A1A1] text-[15px] leading-[19px] tracking-[0.6px]">
        {item.text}
      </strong>
    </div>
  );
}

export default CompanyItem;
