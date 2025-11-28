import { useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../../store/hooks";

import { useGetCategoriesQuery } from "../../../services/categoryApi"; // Kategori adını bulmak için
import {
  goToStep,
  resetCreation,
  type ProductCreationData,
} from "../../../store/slices/productCreationSlice";
import { useCreateProductMutation } from "../../../services/productApi";

export default function AddProductFinal() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const finalData = useAppSelector((state) => state.productCreation.data); // Tüm ürün verisi

  const [createProduct, { isLoading, isError }] = useCreateProductMutation();
  const { data: categories = [] } = useGetCategoriesQuery(); // Kategori listesi

  // Kategori adını idye göre bulma
  const selectedCategory = categories.find(
    (c) => c.id === finalData.categoryId
  );

  // Veri Kaydetme İşlemi
  const handleFinalSave = async () => {
    const payload: ProductCreationData = finalData as ProductCreationData;

    if (!payload.name || !payload.categoryId) {
      alert("Hata: Temel bilgiler eksik.");
      return navigate("/addProductBasicInfo");
    }

    try {
      await createProduct({
        Name: payload.name,
        Description: payload.description || null,
        Price: payload.price,
        CategoryId: payload.categoryId,
      }).unwrap();

      alert("Ürün başarıyla kaydedildi!");
      dispatch(resetCreation()); // State'i sıfırla
      navigate("/products"); // Liste sayfasına dön
    } catch (err) {
      console.error("Kayıt Hatası:", err);
      alert(
        `Kayıt başarısız oldu: ${(err as any).data?.message || "Sunucu hatası"}`
      );
    }
  };

  const handleGoBack = () => {
    dispatch(goToStep(2));
    navigate("/addProductPricing");
  };

  if (isLoading)
    return <div className="text-center mt-10">Ürün Kaydediliyor...</div>;
  if (isError)
    return (
      <div className="text-center mt-10 text-red-600">
        Kayıt işlemi başarısız.
      </div>
    );

  return (
    <div className="p-8 max-w-lg mx-auto bg-white shadow-xl rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Özet ve Onay</h2>

      <div className="space-y-4 p-4 bg-gray-50 rounded-md">
        <p className="font-semibold text-lg border-b pb-2">Temel Bilgiler</p>
        <p>
          <strong>Ad:</strong> {finalData.name}
        </p>
        <p>
          <strong>Açıklama:</strong> {finalData.description || "Yok"}
        </p>
        <p>
          <strong>Kategori:</strong> {selectedCategory?.name || "Bilinmiyor"}
        </p>
      </div>

      <div className="space-y-4 p-4 bg-gray-50 rounded-md mt-4">
        <p className="font-semibold text-lg border-b pb-2">Fiyatlandırma</p>
        <p>
          <strong>Fiyat:</strong> {finalData.price} {finalData.currency}
        </p>
        <p>
          <strong>İndirim:</strong> {finalData.discount}%
        </p>
      </div>

      <div className="flex justify-between pt-6">
        <button
          type="button"
          onClick={handleGoBack}
          className="px-4 py-2 bg-gray-300 text-gray-800 font-semibold rounded-md hover:bg-gray-400"
        >
          Geri
        </button>

        <button
          type="button"
          onClick={handleFinalSave}
          className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-md shadow-lg hover:bg-purple-700"
        >
          Ürünü Veritabanına Kaydet
        </button>
      </div>
    </div>
  );
}
