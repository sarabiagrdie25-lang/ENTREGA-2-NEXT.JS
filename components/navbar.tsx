import Link from "next/link";

export function Navbar() {
  return (
    <header className="bg-blue-600 p-4 text-white shadow-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          FitnessTracker
        </Link>
        <nav>
          <ul className="flex gap-4">
            <li>
              <Link href="/" className="hover:underline">Inicio</Link>
            </li>
            <li>
              <Link href="/rutinas" className="hover:underline">Rutinas</Link>
            </li>
            <li>
              <Link href="/ejercicios" className="hover:underline">Ejercicios</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}