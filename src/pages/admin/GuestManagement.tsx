import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Copy,
  Pencil,
  Trash2,
  Users,
  Link2,
  X,
  Check,
  Loader2,
  RefreshCw,
} from "lucide-react";

import { guestService, type Guest } from "../../services/guest.service";

export default function GuestManagement() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const loadGuests = async (keyword = "") => {
    try {
      setLoading(true);
      setError("");

      const response = await guestService.getAll(keyword);

      setGuests(response.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Không thể tải danh sách khách",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadGuests(search);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [search]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Vui lòng nhập tên khách mời");
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (editingGuest) {
        await guestService.update(editingGuest._id, name.trim());
      } else {
        await guestService.create(name.trim());
      }

      setName("");
      setEditingGuest(null);

      await loadGuests(search);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể lưu khách mời");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (guest: Guest) => {
    setEditingGuest(guest);
    setName(guest.name);
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleCancelEdit = () => {
    setEditingGuest(null);
    setName("");
    setError("");
  };

  const handleDelete = async (guest: Guest) => {
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa "${guest.name}" không?`,
    );

    if (!confirmed) return;

    try {
      setError("");

      await guestService.delete(guest._id);

      await loadGuests(search);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể xóa khách mời");
    }
  };

  const handleCopy = async (guest: Guest) => {
    try {
      const invitationUrl = `${window.location.origin}/vantuyenthudieuwedding/${encodeURIComponent(
        guest.name.trim(),
      )}`;

      await navigator.clipboard.writeText(invitationUrl);

      setCopiedId(guest._id);

      window.setTimeout(() => {
        setCopiedId((current) => (current === guest._id ? null : current));
      }, 2000);
    } catch {
      setError("Không thể copy link. Hãy thử lại.");
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#F6F5F0] px-4 py-8 text-[#35432D] md:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* HEADER */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A906F]">
              Wedding Administration
            </p>

            <h1 className="font-serif text-3xl font-bold md:text-4xl">
              Quản lý khách mời
            </h1>

            <p className="mt-2 text-sm text-[#888477]">
              Quản lý danh sách và link thiệp cưới riêng cho từng khách mời.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadGuests(search)}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#D8D2C3] bg-white px-4 py-3 text-sm font-medium transition hover:bg-[#F0EEE6]"
          >
            <RefreshCw size={16} />
            Làm mới
          </button>
        </header>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#E6E1D5] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#918B7D]">Tổng khách mời</p>

                <p className="mt-2 text-3xl font-bold">{guests.length}</p>
              </div>

              <div className="rounded-xl bg-[#EDF0E7] p-4 text-[#596B45]">
                <Users size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E6E1D5] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#918B7D]">Link thiệp đã tạo</p>

                <p className="mt-2 text-3xl font-bold">
                  {guests.filter((guest) => guest.invitationUrl).length}
                </p>
              </div>

              <div className="rounded-xl bg-[#F4EFE3] p-4 text-[#A38A54]">
                <Link2 size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* FORM */}
        <section className="rounded-2xl border border-[#E6E1D5] bg-white p-5 shadow-sm md:p-7">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-bold">
                {editingGuest ? "Chỉnh sửa khách mời" : "Thêm khách mời mới"}
              </h2>

              <p className="mt-1 text-sm text-[#918B7D]">
                Nhập tên để hệ thống tự tạo link thiệp riêng.
              </p>
            </div>

            {editingGuest && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="rounded-lg p-2 text-[#918B7D] hover:bg-[#F5F3ED]"
                aria-label="Hủy chỉnh sửa"
              >
                <X size={20} />
              </button>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ví dụ: Bạn Quyết và người thương"
              className="min-w-0 flex-1 rounded-xl border border-[#DDD8CA] bg-[#FCFBF8] px-4 py-3 outline-none transition placeholder:text-[#B1AA9A] focus:border-[#68784E] focus:ring-2 focus:ring-[#68784E]/10"
            />

            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#46563A] px-6 py-3 font-medium text-white transition hover:bg-[#35432D] disabled:opacity-60"
            >
              {saving ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Plus size={18} />
              )}

              {editingGuest ? "Cập nhật" : "Thêm khách"}
            </button>
          </form>

          {error && (
            <p className="mt-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}
        </section>

        {/* GUEST TABLE */}
        <section className="overflow-hidden rounded-2xl border border-[#E6E1D5] bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-[#EEEAE0] p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-xl font-bold">
                Danh sách khách mời
              </h2>

              <p className="mt-1 text-sm text-[#918B7D]">
                {guests.length} khách trong danh sách hiện tại
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#AAA391]"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Tìm tên khách mời..."
                className="w-full rounded-xl border border-[#E4DFD3] bg-[#FCFBF8] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#68784E]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-[#F9F8F4] text-xs uppercase tracking-wider text-[#918B7D]">
                <tr>
                  <th className="px-6 py-4">Khách mời</th>
                  <th className="px-6 py-4">Slug</th>
                  <th className="px-6 py-4">Ngày tạo</th>
                  <th className="px-6 py-4">Link thiệp</th>
                  <th className="px-6 py-4 text-right">Thao tác</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0EDE5]">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-16 text-center">
                      <Loader2
                        size={24}
                        className="mx-auto animate-spin text-[#68784E]"
                      />

                      <p className="mt-3 text-[#918B7D]">Đang tải dữ liệu...</p>
                    </td>
                  </tr>
                ) : guests.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-16 text-center">
                      <Users size={32} className="mx-auto text-[#C4BDAE]" />

                      <p className="mt-3 text-[#918B7D]">
                        Chưa có khách mời nào.
                      </p>
                    </td>
                  </tr>
                ) : (
                  guests.map((guest) => (
                    <tr
                      key={guest._id}
                      className="transition hover:bg-[#FCFBF8]"
                    >
                      <td className="px-6 py-4">
                        <p className="font-semibold text-[#35432D]">
                          {guest.name}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <code className="rounded-md bg-[#F3F1EA] px-2 py-1 text-xs text-[#77705F]">
                          {guest.slug}
                        </code>
                      </td>

                      <td className="px-6 py-4 text-[#918B7D]">
                        {formatDate(guest.createdAt)}
                      </td>

                      <td className="px-6 py-4">
                        <button
                          type="button"
                          onClick={() => void handleCopy(guest)}
                          className="flex items-center gap-2 rounded-lg bg-[#EDF0E7] px-3 py-2 text-xs font-semibold text-[#46563A] transition hover:bg-[#E1E7D8]"
                        >
                          {copiedId === guest._id ? (
                            <>
                              <Check size={15} />
                              Đã copy
                            </>
                          ) : (
                            <>
                              <Copy size={15} />
                              Copy link
                            </>
                          )}
                        </button>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(guest)}
                            title="Chỉnh sửa"
                            className="rounded-lg p-2 text-[#8B805F] transition hover:bg-[#F4EFE3]"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() => void handleDelete(guest)}
                            title="Xóa khách"
                            className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
