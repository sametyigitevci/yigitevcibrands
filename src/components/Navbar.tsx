import Link from "next/link";
import Logo from "./Logo";
import CategoryMenu from "./CategoryMenu";
import { getCategories } from "@/lib/data";

export default async function Navbar() {
  const categories = await getCategories();

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-navy-900/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Logo size={48} />
          <span className="hidden font-serif-display text-lg tracking-wide text-cream sm:block">
            Yiğit Evci
          </span>
        </Link>
        <CategoryMenu categories={categories} />
      </div>
    </header>
  );
}
