import type { SVGProps } from "react";

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.6 2h-3.1v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9.4a6 6 0 1 0 5.2 6V8.6a7.3 7.3 0 0 0 4.3 1.400V6.900A4.3 4.3 0 0 1 16.6 2Z" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2a10 10 0 0 0-8.6 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 18.200a8.2 8.2 0 0 1-4.2-1.100l-.3-.2-3 .8.8-2.9-.2-.300A8.2 8.2 0 1 1 12 20.200Zm4.5-6.100c-.2-.1-1.5-.7-1.7-.800s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.100a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.700c-.1-.2 0-.4.1-.500l.4-.4.2-.400a.5.5 0 0 0 0-.400l-.8-1.800c-.2-.5-.4-.4-.6-.400h-.500a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.800c.6.3 1.1.4 1.4.500a3.4 3.4 0 0 0 1.6.1 2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.200c0-.1-.2-.2-.4-.300Z" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="font-display text-xl font-semibold tracking-[0.14em] text-foreground">
        BARBER<span className="text-primary">CLUB</span>
      </span>
      <span className="mt-1 flex items-center gap-2 text-[0.55rem] tracking-[0.5em] text-muted-foreground">
        <span className="h-px w-4 bg-primary" />
        AGADIR
      </span>
    </span>
  );
}
