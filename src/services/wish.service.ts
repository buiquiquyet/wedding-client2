const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export interface Wish {
  _id: string;
  guestId: string;
  guestName: string;
  message: string;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  total?: number;
}

const request = async <T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<ApiResponse<T>> => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Có lỗi xảy ra");
  }

  return result;
};

export const wishService = {
  // Khách gửi lời chúc
  create: async (guestName: string | undefined, message: string) =>
    request<Wish>("/wishes", {
      method: "POST",
      body: JSON.stringify({ guestName, message }),
    }),

  // Admin lấy danh sách
  getAll: async (search = "") => {
    const params = new URLSearchParams();

    if (search.trim()) {
      params.set("search", search.trim());
    }

    const query = params.toString();

    return request<Wish[]>(`/wishes${query ? `?${query}` : ""}`);
  },

  // Admin xóa
  delete: async (id: string) =>
    request<null>(`/wishes/${id}`, {
      method: "DELETE",
    }),
};
