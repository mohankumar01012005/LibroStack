interface Props {
  className?: string;
}

const Skeleton = ({
  className = "",
}: Props) => {
  return (
    <div
      className={`
        animate-pulse
        bg-slate-200
        rounded-2xl
        ${className}
      `}
    />
  );
};

export default Skeleton;