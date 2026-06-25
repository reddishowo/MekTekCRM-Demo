import Heading from "@/components/ui/heading";
import { Separator } from "@/components/ui/separator";
import { isDemoMode } from "@/lib/demo/mode";
import React from "react";

interface ContainerProps {
  title: string;
  description: string;
  visibility?: string;
  children: React.ReactNode;
}

const Container = ({
  title,
  description,
  visibility,
  children,
}: ContainerProps) => {
  const demoMode = isDemoMode();

  return (
    <div className="flex flex-col flex-1 h-full w-full">
      <Heading
        title={title}
        description={description}
        visibility={visibility}
      />
      {demoMode && (
        <div className="mt-4 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/30 dark:text-amber-100">
          <span className="font-semibold">Demo mode:</span>{" "}
          portfolio data is mocked, and create/update/delete actions show success without
          persisting to a database.
        </div>
      )}
      <Separator className="my-4" />
      <div className="flex-1 min-h-0 w-full">
        {children}
      </div>
    </div>
  );
};

export default Container;
