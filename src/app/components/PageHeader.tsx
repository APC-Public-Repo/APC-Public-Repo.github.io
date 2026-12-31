import type { ReactNode } from "react";

export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-12">
      <h1>{title}</h1>
      {children && (
        <div className="mt-4 max-w-prose text-lg leading-relaxed text-gray-600">
          {children}
        </div>
      )}
    </header>
  );
}
