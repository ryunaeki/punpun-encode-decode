interface SkeletonProps {
  lines?: number;
}

export const Skeleton = ({ lines = 4 }: SkeletonProps) => (
  <div className="skeleton" aria-label="読み込み中">
    {Array.from({ length: lines }, (_, index) => (
      <span key={index} className="skeleton__line" />
    ))}
  </div>
);
