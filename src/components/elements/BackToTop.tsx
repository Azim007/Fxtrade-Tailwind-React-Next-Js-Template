

type BackToTopProps = {
  scroll: boolean;
};

export default function BackToTop({ scroll }: BackToTopProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {scroll && (
        <a
          className="scroll-top scroll-to-target fixed right-10 bottom-10 w-14 h-14 leading-14 text-center rounded-full bg-yellow-500 border border-white text-base cursor-pointer text-white z-9"
          href="#top"
          onClick={handleClick}
        >
          <i className="icon-8 relative inline-block -rotate-55"></i>
        </a>
      )}
    </>
  );
}
