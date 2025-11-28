const LoadingFallback = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent border-solid rounded-full animate-spin"></div>

      <p className="mt-4 text-lg font-medium text-gray-700">Yükleniyor</p>
    </div>
  );
};

export default LoadingFallback;
