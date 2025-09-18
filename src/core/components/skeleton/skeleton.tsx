import cn from "clsx";

type SkeletonProps = {
  className?: string;
};

const Skeleton = ({ className }: SkeletonProps) => {
  return <div className={cn("animate-pulse bg-gray-600", className)} />;
};

export default Skeleton;
