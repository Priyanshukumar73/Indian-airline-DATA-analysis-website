export default function NotebookChartImage({ src, alt }) {
  return (
    <div className="overflow-hidden rounded-xl border border-cloud bg-white">
      <img
        src={src}
        alt={alt}
        className="w-full transition-transform duration-500 hover:scale-[1.03]"
      />
    </div>
  );
}
