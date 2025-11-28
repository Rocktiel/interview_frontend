import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  useGetProductByIdQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "../../services/productApi";
import type { ProductUpdateRequestDto } from "../../types/dto/dto";

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const productId = id ? parseInt(id) : undefined;
  const navigate = useNavigate();

  const {
    data: product,
    isLoading,
    isError,
  } = useGetProductByIdQuery(productId as number, { skip: !productId });
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProductUpdateRequestDto>();

  React.useEffect(() => {
    if (product) {
      reset({
        Id: product.id,
        Name: product.name,
        Description: product.description ?? "",
        Price: product.price,
        CategoryId: product.categoryId,
      });
    }
  }, [product, reset]);

  const handleUpdate = async (formData: ProductUpdateRequestDto) => {
    try {
      await updateProduct(formData).unwrap();
      alert("Ürün başarıyla güncellendi!");
    } catch (err) {
      console.error("Güncelleme hatası:", err);
      alert("Güncelleme başarısız oldu. Lütfen tekrar deneyin.");
    }
  };

  const handleDelete = async () => {
    if (
      !window.confirm(
        `"${product?.name}" ürününü silmek istediğinizden emin misiniz?`
      )
    ) {
      return;
    }
    try {
      await deleteProduct(productId as number).unwrap();
      alert("Ürün başarıyla silindi.");
      navigate("/products"); // Listeleme sayfasına yönlendir
    } catch (err) {
      console.error("Silme hatası:", err);
      alert("Silme işlemi başarısız oldu.");
    }
  };

  if (!productId)
    return <div className="text-center mt-10">Geçersiz Ürün ID'si.</div>;
  if (isLoading)
    return (
      <div className="text-center mt-10">Ürün Detayları Yükleniyor...</div>
    );
  if (isError)
    return (
      <div className="text-center mt-10 text-red-600">
        Hata: Detaylar yüklenemedi.
      </div>
    );
  if (!product)
    return <div className="text-center mt-10">Ürün bulunamadı.</div>;

  console.log("Ürün Detayı:", product.id, product.name);
  return (
    <div className="p-8 max-w-2xl mx-auto bg-white shadow-xl rounded-lg">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6">
        Ürün Detayı: {product.name}
      </h1>

      <form onSubmit={handleSubmit(handleUpdate)} className="space-y-6">
        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">ID :</span>
          <span>{product.id}</span>
        </div>
        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">
            Oluşturulma Tarihi:
          </span>
          <span>{new Date(product.createdAt).toLocaleDateString()}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">Kategori:</span>
          <span>{product.categoryName}</span>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="Name"
            className="block text-sm font-medium text-gray-700"
          >
            Ürün Adı
          </label>
          <input
            id="Name"
            type="text"
            {...register("Name", { required: "Ad zorunludur" })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.Name && (
            <p className="text-red-500 text-xs mt-1">{errors.Name.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <label
            htmlFor="Description"
            className="block text-sm font-medium text-gray-700"
          >
            Açıklama
          </label>
          <textarea
            id="Description"
            {...register("Description")}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="Price"
            className="block text-sm font-medium text-gray-700"
          >
            Fiyat ($)
          </label>
          <input
            id="Price"
            type="number"
            step="0.01"
            {...register("Price", {
              valueAsNumber: true,
              required: "Fiyat zorunludur",
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.Price && (
            <p className="text-red-500 text-xs mt-1">{errors.Price.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <label
            htmlFor="CategoryId"
            className="block text-sm font-medium text-gray-700"
          >
            Kategori ID
          </label>
          <input
            id="CategoryId"
            type="number"
            {...register("CategoryId", {
              valueAsNumber: true,
              required: "Kategori ID zorunludur",
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.CategoryId && (
            <p className="text-red-500 text-xs mt-1">
              {errors.CategoryId.message}
            </p>
          )}
        </div>

        <div className="flex justify-between pt-4">
          <button
            type="submit"
            disabled={isUpdating}
            className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-green-400 transition"
          >
            {isUpdating ? "Güncelleniyor..." : "Değişiklikleri Kaydet"}
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="px-6 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition"
          >
            Ürünü Sil
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductDetailPage;
