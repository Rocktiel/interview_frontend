// src/types/dto.ts

// Backend'den gelen Login yanıtının başarılı veri kısmı
// Bu, JWT Token'ı içerir.
export interface LoginSuccessResponse {
  accessToken: string;
}

// Login işlemi için API'ye gönderilen istek gövdesi
// Zod şemasında kullandığınız tiplerle uyumlu olmalıdır.
export interface LoginRequestDto {
  email: string;
  password: string;
}

// Hata yönetimi ve başarılı dönüşler için backend'inizdeki BaseResponse yapısı
// (RTK Query ve Axios hatalarını yönetmek için gereklidir)
export interface BaseApiResponse<T> {
  data: T | null; // Başarılı durumda dönecek veri (örneğin LoginSuccessResponse)
  message: string; // İşlem mesajı
  success: boolean; // İşlemin başarılı olup olmadığını belirtir
}

export interface ProductListRequestDto {
  // Genel arama terimi (opsiyonel)
  SearchTerm?: string | null;

  // Sıralanacak alan (Örn: "Name", "Price")
  SortBy?: string | null;

  // Sıralama yönü (Örn: "asc", "desc")
  SortOrder?: "asc" | "desc" | null;

  // Pagination eklenecekse buraya gelir (Örn: PageIndex?: number)
}

// ---------------------------------------------
// 2. YANIT DTO'su (Response DTO)
// Backend'den ürün listesi olarak gelecek tek bir ürünün yapısı.
// Backend'deki ProductResponseDto'ya karşılık gelir.
// ---------------------------------------------

export interface ProductResponseDto {
  id: number; // Küçük harfle geldiğini varsayıyoruz
  name: string;
  description: string | null;
  price: number;
  categoryId: number;
  categoryName: string; // Küçük harfle geldiğini varsayıyoruz
  createdAt: string;
}
export interface ProductUpdateRequestDto {
  /**
   * Güncellenecek ürünün ID'si (Primary Key).
   * Backend'de hangi ürünün güncelleneceğini belirtir.
   */
  Id: number;

  /**
   * Ürün Adı (Zorunlu)
   */
  Name: string;

  /**
   * Ürün Açıklaması (Opsiyonel)
   */
  Description: string | null;

  /**
   * Ürün Fiyatı (Decimal -> number)
   */
  Price: number;

  /**
   * Ürünün ait olduğu yeni Kategori ID'si (Foreign Key)
   */
  CategoryId: number;
}

export interface CategoryResponseDto {
  id: number;
  name: string; // Kategori adı (Category1, Category2)
  createdAt: string;
}
export interface ProductCreateRequestDto {
  Name: string;
  Description: string | null;
  Price: number;
  CategoryId: number;
}
