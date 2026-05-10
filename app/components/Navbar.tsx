import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/cats">Cats</Link>
        <Link href="/dogs">Dogs</Link>
      </div>
    </nav>
  );
}
