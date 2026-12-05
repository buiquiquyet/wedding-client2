import { useState } from "react";
import { Heart, Send, Loader2, CheckCircle2 } from "lucide-react";

import { wishService } from "../services/wish.service";

type WishFormProps = {
  guestName?: string;
  onWishSent?: () => void;
};

export default function WishForm({ guestName, onWishSent }: WishFormProps) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Bắt buộc nhập lời chúc
    if (!message.trim()) {
      setError("Bạn hãy nhập lời chúc nhé!");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess(false);

      // Có slug thì lấy tên khách theo slug.
      // Không có slug thì Backend tự mặc định tên là "Bạn".
      await wishService.create(guestName, message.trim());

      setMessage("");
      setSuccess(true);
      onWishSent?.();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gửi lời chúc thất bại. Vui lòng thử lại.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto w-full max-w-[420px] px-5 py-12">
      <div className="text-center">
        <Heart className="mx-auto h-8 w-8 fill-[#89936B] text-[#89936B]" />

        <h2 className="mt-4 font-['Great_Vibes'] text-4xl text-[#69744F]">
          Gửi lời chúc
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#777966]">
          Những lời chúc yêu thương của bạn sẽ là món quà ý nghĩa dành cho chúng
          mình.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <textarea
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            setSuccess(false);
            setError("");
          }}
          rows={5}
          maxLength={1000}
          required
          placeholder="Viết lời chúc của bạn tại đây..."
          className="w-full resize-none rounded-2xl border border-[#D9DCCB] bg-white/80 p-4 text-sm leading-7 text-[#555B45] outline-none transition placeholder:text-gray-400 focus:border-[#89936B] focus:ring-2 focus:ring-[#89936B]/10"
        />

        <div className="flex justify-between text-xs text-gray-400">
          <span>Lời chúc tối đa 1000 ký tự</span>
          <span>{message.length}/1000</span>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {success && (
          <div className="flex items-center gap-2 rounded-xl bg-green-50 p-3 text-sm text-green-700">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            Cảm ơn bạn! Lời chúc đã được gửi thành công.
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !message.trim()}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#78845C] px-6 py-3.5 text-sm font-medium text-white shadow-md transition hover:bg-[#65734B] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Đang gửi...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Gửi lời chúc
            </>
          )}
        </button>
      </form>
    </section>
  );
}
