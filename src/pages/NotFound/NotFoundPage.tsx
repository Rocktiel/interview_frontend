import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen  flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Sayfa Bulunamadı!
        </h1>

        <Link
          to="/"
          className="inline-flex items-center gap-2  hover:from-blue-600 hover:to-purple-700 text-black font-semibold py-3 px-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          Ana Sayfaya Dön
        </Link>
      </div>
    </div>
  );
}
