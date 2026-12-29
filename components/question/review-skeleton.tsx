import { Skeleton, SkeletonPanel, SkeletonText } from '@/components/ui/skeleton';

const Options = () => <div className="mt-6 space-y-2.5">{[0, 1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-13 w-full" />)}</div>;

export const QuestionSkeleton = () => <SkeletonPanel><SkeletonText lines={3} /><Options /></SkeletonPanel>;

export const ReviewSkeleton = () => (
  <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)]">
    <QuestionSkeleton />
    <SkeletonPanel><Skeleton className="mb-5 h-7 w-52" /><Skeleton className="mb-5 h-44 w-full" /><SkeletonText lines={5} /></SkeletonPanel>
  </div>
);
