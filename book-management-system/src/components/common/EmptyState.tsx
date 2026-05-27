import { BookOpen } from "lucide-react";

interface Props {
  title: string;
  description: string;
}

const EmptyState = ({
  title,
  description,
}: Props) => {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-16 flex flex-col items-center justify-center text-center">
      <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mb-6">
        <BookOpen
          size={36}
          className="text-blue-600"
        />
      </div>

      <h2 className="text-2xl font-bold text-slate-900">
        {title}
      </h2>

      <p className="text-slate-500 mt-3 max-w-md">
        {description}
      </p>
    </div>
  );
};

export default EmptyState;