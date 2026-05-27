import { ReactNode } from "react";

interface Props {
  title: string;
  description?: string;
  action?: ReactNode;
}

const PageHeader = ({
  title,
  description,
  action,
}: Props) => {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between gap-6">
      <div>
        <h1 className="text-4xl font-bold text-slate-900">
          {title}
        </h1>

        {description && (
          <p className="text-slate-500 mt-2">
            {description}
          </p>
        )}
      </div>

      {action}
    </div>
  );
};

export default PageHeader;