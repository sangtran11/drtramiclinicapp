declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Chuyển số điện thoại người dùng nhập về định dạng E.164 (+84...)
 * để Google Ads dùng cho Enhanced Conversions.
 */
export const toE164VN = (phone: string | number) => {
  const digits = `${phone}`.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("84")) return `+${digits}`;
  return `+84${digits.replace(/^0+/, "")}`;
};

/**
 * Bắn event `form_success` lên GTM (đã nhúng sẵn trong index.html)
 * ngay sau khi khách đặt lịch thành công.
 */
export const trackFormSuccess = (phone: string | number) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "form_success",
    phoneEC: toE164VN(phone),
  });
};
