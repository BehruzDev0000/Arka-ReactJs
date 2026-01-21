function MainButton({
  content,
  bg = '#ffffff',
  color = '#ffffff',
  mt = 0,
}) {
  return (
    <button
      style={{
        '--btn-bg': bg,
        '--btn-color': color,
        marginTop: `${mt}px`,
      }}
      className="
        bg-[var(--btn-bg)]
        text-[var(--btn-color)]
        border-[1px]
        border-transparent
        rounded-[44px]
        px-[25px]
        py-[13px]
        text-[14px]
        leading-[18px]
        tracking-[1.96px]
        uppercase
        transition
        duration-200
        cursor-pointer

        hover:bg-[var(--btn-color)]
        hover:text-[var(--btn-bg)]
        hover:border-[var(--btn-color)]
      "
    >
      {content}
    </button>
  );
}

export default MainButton;
