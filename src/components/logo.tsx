import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  href?: string;
};

export function Logo({ className, href = '/' }: LogoProps) {
  return (
    <Link href={href} className={cn("flex items-center gap-2 text-lg font-semibold", className)}>
      <ShoppingBag className="h-6 w-6 text-accent" />
      <span className="text-primary-foreground">DynaStore</span>
    </Link>
  );
}
