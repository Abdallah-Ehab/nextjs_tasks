import Link from "next/link";
import { useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-8">
        <div className="card border-0 shadow-sm text-center">
          <div className="card-body py-5">
            <h1 className="display-4 fw-bold mb-3">Lab 2</h1>

            {session ? (
              <div className="alert alert-success">
                <strong>Welcome back!</strong> {session.user.name || session.user.email}
              </div>
            ) : (
              <div className="alert alert-info">
                Sign in to manage products.
              </div>
            )}

            <Link href="/products" className="btn btn-primary btn-lg px-4">
              View Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
