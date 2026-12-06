import { cn } from "./cn";

const sizes = {
  site: "max-w-site",
  prose: "max-w-prose",
  narrow: "max-w-4xl",
};

export default function Container({ as: Tag = "div", size = "site", className, children, ...props }) {
  return (
    <Tag className={cn("mx-auto w-full px-5 sm:px-8 lg:px-12", sizes[size], className)} {...props}>
      {children}
    </Tag>
  );
}
