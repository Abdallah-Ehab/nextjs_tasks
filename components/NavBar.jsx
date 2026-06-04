"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";

export default function NavBar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark shadow-sm sticky-top mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" href="/">Lab 2</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className={`nav-link ${pathname === "/" ? "active" : ""}`} href="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${pathname === "/products" ? "active" : ""}`} href="/products">Products</Link>
            </li>
          </ul>
          <ul className="navbar-nav">
            {session ? (
              <>
                <li className="nav-item d-flex align-items-center me-2">
                  <span className="text-light small">{session.user.email}</span>
                </li>
                <li className="nav-item">
                  <button onClick={() => signOut({ callbackUrl: "/" })} className="btn btn-outline-light btn-sm">Sign Out</button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <button onClick={() => signIn("google")} className="btn btn-outline-light btn-sm">Sign In with Google</button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
