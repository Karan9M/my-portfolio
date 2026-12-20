import { CliButton } from "@/components/cli-button";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { Link } from "next-view-transitions";
import ThemeToggleButton from "./ui/theme-toggle-button";

export default function Navbar() {
  return (
    <div className="site-dock pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto mb-4 flex origin-bottom h-full max-h-14">
      {/* Minimal fade — no heavy blur backdrop */}
      <div className="fixed bottom-0 inset-x-0 h-12 w-full bg-gradient-to-t from-background to-transparent" />
      <Dock
        className={cn(
          "z-50 pointer-events-auto relative mx-auto flex min-h-full h-full items-center px-2",
          // Minimal border + background — no heavy box-shadow chrome
          "bg-background/95 border border-border rounded-full",
        )}
      >
        {DATA.navbar.map((item) => (
          <DockIcon key={item.href}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "size-12",
                  )}
                >
                  <item.icon className="size-4" />
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>
        ))}
        <CliButton />
        <Separator orientation="vertical" className="h-6 mx-1" />
        <DockIcon>
          <Tooltip>
            <TooltipTrigger asChild>
              <ThemeToggleButton variant="circle" start="top-left" />
            </TooltipTrigger>
            <TooltipContent>
              <p>Theme</p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>
      </Dock>
    </div>
  );
}
