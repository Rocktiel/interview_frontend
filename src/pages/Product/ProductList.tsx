import React, { useEffect, useState } from "react";
import { useGetProductsQuery } from "../../services/productApi";
import { useNavigate } from "react-router-dom";
import useDebounce from "../../hooks/useDebounce";
import type {
  ProductListRequestDto,
  ProductResponseDto,
} from "../../types/dto/dto";
interface Column {
  key: keyof ProductResponseDto | "actions";
  label: string;
  sortable: boolean;
}
export default function ProductList() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const [query, setQuery] = useState<ProductListRequestDto>({
    SearchTerm: debouncedSearchTerm,
    SortBy: "Id",
    SortOrder: "asc",
  });

  useEffect(() => {
    setQuery((prev) => ({
      ...prev,
      SearchTerm: debouncedSearchTerm,
    }));
  }, [debouncedSearchTerm]);

  const {
    data: products = [],
    isLoading,
    isFetching,
    error,
  } = useGetProductsQuery(query);

  const handleRowClick = (id: number) => {
    navigate(`/products/${id}`);
  };

  const handleSort = (key: string) => {
    setQuery((prev) => ({
      ...prev,
      SortBy: key,
      SortOrder:
        prev.SortBy === key && prev.SortOrder === "asc" ? "desc" : "asc",
    }));
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const columns: Column[] = [
    { key: "id", label: "ID", sortable: true },
    { key: "name", label: "Ürün Adı", sortable: true },
    { key: "price", label: "Fiyat", sortable: true },
    { key: "categoryName", label: "Kategori", sortable: false },
    { key: "createdAt", label: "Oluşturulma Tarihi", sortable: true },
  ];

  if (isLoading)
    return <div className="text-center mt-10">Ürünler Yükleniyor...</div>;
  if (error)
    return (
      <div className="text-center mt-10 text-red-600">
        Hata: Sunucuya Erişilemedi.
      </div>
    );
  console.log("Ürünler:", products);
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Ürün Listesi</h1>

        <button
          onClick={() => navigate("/addProductBasicInfo")}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-150"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
              clipRule="evenodd"
            />
          </svg>
          <span>Ürün Ekle</span>
        </button>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Ürün Ara (İsim/Açıklama)"
          value={searchTerm}
          onChange={handleSearch}
          className="w-full md:w-1/3 p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
        />
        {(isLoading || isFetching) && (
          <span className="ml-4 text-blue-500">Güncelleniyor...</span>
        )}
      </div>

      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key as string}
                  onClick={() =>
                    column.sortable && handleSort(column.key as string)
                  }
                  className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
                    column.sortable ? "cursor-pointer hover:bg-gray-100" : ""
                  }`}
                >
                  {column.label}
                  {column.sortable && query.SortBy === column.key && (
                    <span className="ml-1">
                      {query.SortOrder === "asc" ? " ▲" : " ▼"}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product) => (
              <tr
                key={product.id}
                onClick={() => handleRowClick(product.id)}
                className="hover:bg-blue-50 cursor-pointer transition duration-150"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {product.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {product.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  ${product.price}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {product.categoryName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(product.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
