export type Guest = {
  _id?: string;
  slug: string;
  name: string;
  invitationUrl?: string;
};

/**
 * Lấy tên khách mời từ slug.
 *
 * - Không có slug: mặc định là "Bạn".
 * - Có slug: trả về tên được truyền vào từ MongoDB.
 * - Không tìm thấy tên: tạo tên tạm từ slug.
 */
export function getGuestName(slug?: string, guestName?: string): string {
  if (!slug) return "Bạn";

  if (guestName?.trim()) {
    return guestName.trim();
  }

  return decodeURIComponent(slug)
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toLocaleUpperCase("vi-VN") + word.slice(1))
    .join(" ");
}

/**
 * Tạo URL thiệp cưới riêng cho khách mời.
 */
export function createGuestLink(slug: string): string {
  const baseUrl = window.location.origin;
  const route = "/vantuyenthudieuwedding";

  if (!slug?.trim()) {
    return `${baseUrl}${route}`;
  }

  return `${baseUrl}${route}/${encodeURIComponent(slug)}`;
}
