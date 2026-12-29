// A post's cover image, or the school logo on a cream panel when the post has none
export default function BlogCover({
  src,
  alt,
  logo,
  className = "",
  eager = false,
}: {
  src: string | null;
  alt: string;
  logo: string;
  className?: string;
  eager?: boolean;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover ${className}`}
      />
    );
  }
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center bg-[#fdf7ee] ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[70%] bg-[#dfae19]/[0.12] blur-[60px] rounded-full" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[70%] bg-[#842b46]/[0.08] blur-[60px] rounded-full" />
      {logo && (
        <img
          src={logo}
          alt=""
          className="relative w-[34%] max-w-[180px] h-auto opacity-90"
        />
      )}
    </div>
  );
}
