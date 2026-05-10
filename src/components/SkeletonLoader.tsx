// Skeleton screen shown while tasks are loading
const SkeletonLoader = () => {
  return (
    <div className="space-y-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm animate-pulse"
        >
          {/* Checkbox placeholder */}
          <div className="w-5 h-5 rounded-full bg-gray-200 shrink-0" />
          {/* Title placeholder */}
          <div className="flex-1 h-4 bg-gray-200 rounded-full" />
          {/* Button placeholders */}
          <div className="w-12 h-7 bg-gray-200 rounded-lg" />
          <div className="w-12 h-7 bg-gray-200 rounded-lg" />
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;