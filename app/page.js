import Link from "next/link";

export default function Home() {
  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-8">
        <div className="card border-0 shadow-sm text-center">
          <div className="card-body py-5">
            <h1 className="display-4 fw-bold mb-3">Lab 2</h1>
            <Link href="/products" className="btn btn-primary btn-lg px-4">
              View Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
