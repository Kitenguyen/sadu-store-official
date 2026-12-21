import type { Product } from "./products";

type FbqArgs = [string, string, Record<string, unknown>?, Record<string, unknown>?];

type AnalyticsLine = {
  product: Pick<Product, "id" | "sku" | "name" | "category" | "price">;
  quantity: number;
};

type QueuedEvent = {
  event: string;
  payload: Record<string, unknown>;
};

type FbqWindow = Window & {
  __saduFbFlushTimer?: number;
  __saduFbQueue?: QueuedEvent[];
  dataLayer?: Array<Record<string, unknown>>;
  fbq?: (...args: FbqArgs) => void;
};

const STANDARD_EVENTS = new Set([
  "ViewContent",
  "AddToCart",
  "InitiateCheckout",
  "Purchase",
  "Contact",
]);

function getTrackingWindow(): FbqWindow | null {
  if (typeof window === "undefined") return null;
  return window as FbqWindow;
}

function pushDebugEvent(event: string, payload: Record<string, unknown>) {
  const trackingWindow = getTrackingWindow();
  if (!trackingWindow) return;
  trackingWindow.dataLayer?.push({
    event: `sadu_${event}`,
    ...payload,
  });
}

function sendToPixel(trackingWindow: FbqWindow, event: string, payload: Record<string, unknown>) {
  if (!trackingWindow.fbq) return;
  const method = STANDARD_EVENTS.has(event) ? "track" : "trackCustom";
  // `event_id` is not an event parameter: Meta reads it from the 4th argument (used for dedup).
  const { event_id: eventId, ...params } = payload;
  if (typeof eventId === "string" && eventId) {
    trackingWindow.fbq(method, event, params, { eventID: eventId });
    return;
  }
  trackingWindow.fbq(method, event, params);
}

function flushQueuedEvents(trackingWindow: FbqWindow) {
  if (!trackingWindow.fbq || !trackingWindow.__saduFbQueue?.length) return;
  const queue = [...trackingWindow.__saduFbQueue];
  trackingWindow.__saduFbQueue = [];
  queue.forEach((item) => sendToPixel(trackingWindow, item.event, item.payload));
}

function scheduleQueueFlush(trackingWindow: FbqWindow) {
  if (trackingWindow.__saduFbFlushTimer || typeof window === "undefined") return;
  trackingWindow.__saduFbFlushTimer = window.setInterval(() => {
    if (!trackingWindow.fbq) return;
    flushQueuedEvents(trackingWindow);
    if (trackingWindow.__saduFbFlushTimer) {
      window.clearInterval(trackingWindow.__saduFbFlushTimer);
      trackingWindow.__saduFbFlushTimer = undefined;
    }
  }, 500);
}

export function trackEvent(event: string, payload: Record<string, unknown> = {}) {
  const trackingWindow = getTrackingWindow();
  if (!trackingWindow) return;

  pushDebugEvent(event, payload);

  if (!trackingWindow.fbq) {
    trackingWindow.__saduFbQueue = [...(trackingWindow.__saduFbQueue ?? []), { event, payload }];
    scheduleQueueFlush(trackingWindow);
    return;
  }

  flushQueuedEvents(trackingWindow);
  sendToPixel(trackingWindow, event, payload);
}

function toContents(lines: AnalyticsLine[]) {
  return lines.map((line) => ({
    id: line.product.sku,
    item_price: line.product.price,
    quantity: line.quantity,
  }));
}

export function trackViewContent(page: "store" | "egg" = "store") {
  trackEvent("ViewContent", {
    content_name: page === "egg" ? "Trứng gà SADU - Quà Tết 2027" : "SADU Store Official",
    content_category: page === "egg" ? "trung-ga" : "landing_page",
    content_type: "product_group",
  });
}

export function trackSelectItem(
  product: Pick<Product, "id" | "sku" | "name" | "category" | "price">,
  quantity = 1,
  source = "landing_page",
) {
  trackEvent("SelectItem", {
    content_ids: [product.sku],
    content_name: product.name,
    content_category: product.category,
    content_type: "product",
    quantity,
    source,
    value: product.price * quantity,
    currency: "VND",
  });
}

export function trackAddToCart(
  product: Pick<Product, "id" | "sku" | "name" | "category" | "price">,
  quantity = 1,
  source = "landing_page",
) {
  trackEvent("AddToCart", {
    content_ids: [product.sku],
    content_name: product.name,
    content_category: product.category,
    content_type: "product",
    contents: [
      {
        id: product.sku,
        item_price: product.price,
        quantity,
      },
    ],
    source,
    value: product.price * quantity,
    currency: "VND",
  });
}

export function trackViewCart(lines: AnalyticsLine[], subtotal: number) {
  trackEvent("ViewCart", {
    content_type: "product",
    content_ids: lines.map((line) => line.product.sku),
    contents: toContents(lines),
    num_items: lines.reduce((sum, line) => sum + line.quantity, 0),
    value: subtotal,
    currency: "VND",
  });
}

export function trackInitiateCheckout(lines: AnalyticsLine[], value: number) {
  trackEvent("InitiateCheckout", {
    content_type: "product",
    content_ids: lines.map((line) => line.product.sku),
    contents: toContents(lines),
    num_items: lines.reduce((sum, line) => sum + line.quantity, 0),
    value,
    currency: "VND",
  });
}

/**
 * Fired once when the order form is sent successfully (COD order request).
 * This is the event Meta "Mua hàng" (Purchase) campaigns optimize for.
 */
export function trackPurchase(lines: AnalyticsLine[], value: number, orderId: string) {
  trackEvent("Purchase", {
    content_type: "product",
    content_ids: lines.map((line) => line.product.sku),
    contents: toContents(lines),
    num_items: lines.reduce((sum, line) => sum + line.quantity, 0),
    value,
    currency: "VND",
    order_id: orderId,
    event_id: orderId,
  });
}

export function trackApplyVoucher(code: string, discount: number, value: number) {
  trackEvent("ApplyVoucher", {
    voucher_code: code,
    discount_value: discount,
    value,
    currency: "VND",
  });
}

export function trackContactClick(channel: "phone" | "zalo", location: string) {
  trackEvent(channel === "phone" ? "ClickPhone" : "ClickZalo", {
    channel,
    location,
  });
  // Standard event so Meta can report/optimize on "Liên hệ" (phone + Zalo clicks).
  trackEvent("Contact", { channel, location });
}
