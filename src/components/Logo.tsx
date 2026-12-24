import logoAndName from "../assets/images/logo-and-name.png";
import { cn } from "@/utils/cn";

export function LogoMark({
  className,
  title = "Mcoordinators logo",
  cut,
}: {
  className?: string;
  title?: string;
  cut?: string;
}) {
  return (
    <img
      src={logoAndName}
      alt={title}
      className={cn("h-auto w-auto", className)}
    />
  );
}

export function Logo({
  className,
  markClassName,
}: {
  light?: boolean;
  showText?: boolean;
  className?: string;
  markClassName?: string;
  textClassName?: string;
  cut?: string;
}) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <LogoMark className={cn("h-10 w-auto sm:h-12", markClassName)} />
    </span>
  );
}
