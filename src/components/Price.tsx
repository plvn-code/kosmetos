import { money } from "@/lib/format";
export const Price = ({ v, className }: { v: number; className?: string }) => <span className={className}>{money(v)}</span>;
