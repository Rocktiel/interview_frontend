import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { ProductSchema } from "../../../types/schemas/productSchema";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { saveStepTwo } from "../../../store/slices/productCreationSlice";
const productPricingSchema = ProductSchema.pick({
  price: true,
  discount: true,
  currency: true,
});

type ProductPricingSchema = z.infer<typeof productPricingSchema>;

export default function AddProductStepTwo() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const productData = useAppSelector((state) => state.productCreation.data); // Mevcut veriyi çek

  const form = useForm<ProductPricingSchema>({
    resolver: zodResolver(productPricingSchema), // 🎯 defaultValues: Redux'taki mevcut veriyi kullan
    defaultValues: {
      price: productData.price || 0,
      discount: productData.discount || 0,
      currency: productData.currency || "USD",
    },
  });

  const onSubmit = (data: ProductPricingSchema) => {
    // Redux'a kaydet ve Final adımı için ilerle
    dispatch(saveStepTwo(data));
    navigate("/addProduct"); // Final sayfasına yönlendir
  };
  const handleGoBack = () => {
    navigate("/addProductBasicInfo");
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6 p-4 border rounded-lg shadow-md"
    >
      <h2 className="text-xl font-semibold mb-4">
        Ürün Fiyatlandırma Bilgileri
      </h2>

      <div>
        <label
          htmlFor="price"
          className="block text-sm font-medium text-gray-700"
        >
          Fiyat
        </label>
        <div className="mt-1 relative rounded-md shadow-sm">
          <input
            id="price"
            type="number"
            step="0.01"
            {...form.register("price", { valueAsNumber: true })}
            className="block w-full border border-gray-300 rounded-md p-2"
          />
        </div>
        {form.formState.errors.price && (
          <p className="mt-1 text-sm text-red-600">
            {form.formState.errors.price.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="discount"
          className="block text-sm font-medium text-gray-700"
        >
          İndirim Oranı (%)
        </label>
        <input
          id="discount"
          type="number"
          step="1"
          {...form.register("discount", { valueAsNumber: true })}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2"
        />
        {form.formState.errors.discount && (
          <p className="mt-1 text-sm text-red-600">
            {form.formState.errors.discount.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="currency"
          className="block text-sm font-medium text-gray-700"
        >
          Para Birimi
        </label>
        <select
          id="currency"
          {...form.register("currency")}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="TRY">TRY</option>
        </select>
        {form.formState.errors.currency && (
          <p className="mt-1 text-sm text-red-600">
            {form.formState.errors.currency.message}
          </p>
        )}
      </div>

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={handleGoBack}
          className="px-4 py-2 bg-gray-300 text-gray-800 font-semibold rounded-md shadow-sm hover:bg-gray-400"
        >
          Geri
        </button>

        <button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="px-4 py-2 bg-green-600 text-white font-semibold rounded-md shadow-sm hover:bg-green-700 disabled:opacity-50"
        >
          Kaydet ve İlerle
        </button>
      </div>
    </form>
  );
}
