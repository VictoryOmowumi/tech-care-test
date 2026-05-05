const SkeletonBlock = ({ className }: { className: string }) => (
  <div className={`animate-pulse rounded-xl bg-[#E6ECEF] ${className}`} />
);

const PatientsPageSkeleton = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[320px_1fr_320px] gap-4 md:gap-6 max-w-400 mx-auto">
      <section className="bg-white rounded-2xl p-5 space-y-4">
        <SkeletonBlock className="h-7 w-32" />
        <SkeletonBlock className="h-10 w-full" />
        <div className="space-y-3">
          {Array.from({ length: 7 }).map((_, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <SkeletonBlock className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <SkeletonBlock className="h-4 w-32" />
                  <SkeletonBlock className="h-3 w-24" />
                </div>
              </div>
              <SkeletonBlock className="h-4 w-6" />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="bg-white rounded-2xl p-5 space-y-5">
          <SkeletonBlock className="h-8 w-52" />
          <SkeletonBlock className="h-75 w-full rounded-2xl" />
        </div>
        <div className="bg-white rounded-2xl p-5 space-y-4">
          <SkeletonBlock className="h-8 w-48" />
          <SkeletonBlock className="h-12 w-full" />
          <SkeletonBlock className="h-12 w-full" />
          <SkeletonBlock className="h-12 w-full" />
        </div>
      </section>

      <section className="space-y-6">
        <div className="bg-white rounded-2xl p-5 space-y-4">
          <div className="flex flex-col items-center">
            <SkeletonBlock className="h-32 w-32 rounded-full" />
            <SkeletonBlock className="mt-4 h-6 w-40" />
          </div>
          <SkeletonBlock className="h-11 w-full rounded-full" />
          <SkeletonBlock className="h-11 w-full rounded-full" />
        </div>
        <div className="bg-white rounded-2xl p-5 space-y-3">
          <SkeletonBlock className="h-8 w-36" />
          <SkeletonBlock className="h-11 w-full" />
          <SkeletonBlock className="h-11 w-full" />
          <SkeletonBlock className="h-11 w-full" />
          <SkeletonBlock className="h-11 w-full" />
        </div>
      </section>
    </div>
  );
};

export default PatientsPageSkeleton;
