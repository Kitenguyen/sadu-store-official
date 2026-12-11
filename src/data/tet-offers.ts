export type TetOffer = {
  id: string;
  productId: string | null;
  name: string;
  boxes: number;
  eggsPerBox: number;
  price: number | null;
  note: string;
};

/** Single source of truth for the 2027 Tết egg campaign. */
export const TET_OFFERS = {
  phone: "0355532863",
  zaloUrl: "https://zalo.me/0355532863",
  showRatings: false,
  deliveryDeadline: null as string | null, // TODO(owner): chốt ngày đặt trước Tết.
  deliveryDeadlineText: "Đặt sớm để chủ động lịch giao quà Tết.",
  offers: [
    {
      id: "t1",
      productId: "combo-trung-ga-thao-duoc-3-tang-1",
      name: "Túi quà 3 tặng 1",
      boxes: 4,
      eggsPerBox: 12,
      price: 358500,
      note: "4 hộp trứng gà SADU · 12 quả/hộp",
    },
    {
      id: "t2",
      productId: "combo-trung-ga-thao-duoc-6-tang-2-tia-to",
      name: "Túi quà 6 tặng 2",
      boxes: 8,
      eggsPerBox: 12,
      price: 717000,
      note: "8 hộp trứng gà SADU · 12 quả/hộp",
    },
    {
      id: "t3",
      productId: null,
      name: "Túi quà doanh nghiệp",
      boxes: 0,
      eggsPerBox: 12,
      price: null,
      note: "TODO(owner): xác nhận cấu hình, giá và quà tặng kèm.",
    },
  ] satisfies TetOffer[],
  b2b: {
    enabled: true,
    minQuantity: null as number | null, // TODO(owner): ngưỡng tối thiểu B2B.
    volumeOffer: "TODO(owner): xác nhận ưu đãi theo số lượng.",
  },
} as const;
