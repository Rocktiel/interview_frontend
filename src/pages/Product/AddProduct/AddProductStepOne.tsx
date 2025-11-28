import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { ProductSchema } from "../../../types/schemas/productSchema";
import { useGetCategoriesQuery } from "../../../services/categoryApi";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { saveStepOne } from "../../../store/slices/productCreationSlice";

const productBasicInfoSchema = ProductSchema.pick({
  name: true,
  description: true,
  categoryId: true,
});

type ProductBasicInfoSchema = z.infer<typeof productBasicInfoSchema>;
export default function AddProductStepOne() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const productData = useAppSelector((state) => state.productCreation.data);
  const { data: categories = [], isLoading: isCategoriesLoading } =
    useGetCategoriesQuery();

  const form = useForm<ProductBasicInfoSchema>({
    resolver: zodResolver(productBasicInfoSchema),
    defaultValues: {
      name: productData.name || "",
      description: productData.description || "",
      categoryId: productData.categoryId || 0,
    },
  });

  const onSubmit = (data: ProductBasicInfoSchema) => {
    // Redux'a kaydet ve ilerle
    dispatch(saveStepOne(data));
    navigate("/addProductPricing"); // Bir sonraki adıma yönlendir
  };
  if (isCategoriesLoading) {
    return <div className="text-center mt-10">Kategoriler Yükleniyor...</div>;
  }
  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6 p-4 border rounded-lg shadow-md"
    >
      <h2 className="text-xl font-semibold mb-4">Ürün Temel Bilgileri</h2>

      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700"
        >
          Ürün Adı
        </label>
        <input
          id="name"
          type="text"
          {...form.register("name")}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />
        {form.formState.errors.name && (
          <p className="mt-1 text-sm text-red-600">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-gray-700"
        >
          Açıklama
        </label>
        <textarea
          id="description"
          rows={3}
          {...form.register("description")}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />
        {form.formState.errors.description && (
          <p className="mt-1 text-sm text-red-600">
            {form.formState.errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="categoryId"
          className="block text-sm font-medium text-gray-700"
        >
          Kategori
        </label>
        <select
          id="categoryId"
          {...form.register("categoryId", { valueAsNumber: true })}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        >
          <option value={0}>-- Kategori Seçiniz --</option>{" "}
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        {form.formState.errors.categoryId && (
          <p className="mt-1 text-sm text-red-600">
            {form.formState.errors.categoryId.message}
          </p>
        )}
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md shadow-sm hover:bg-blue-700 disabled:opacity-50"
        >
          İleri
        </button>
      </div>
    </form>
  );
}
