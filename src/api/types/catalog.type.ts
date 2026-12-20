export type Category = {
  _id: string;
  name: string;
  image?: string;
  slug?: string;
};
export type Brand = { _id: string; name: string; image?: string };
export type ProductType = {
  _id: string;
  title: string;
  description: string;
  price: number;
  priceAfterDiscount?: number;
  imageCover: string;
  images?: string[];
  ratingsAverage: number;
  ratingsQuantity: number;
  quantity: number;
  category?: Category;
  brand?: Brand;
  subcategory?: { _id: string; name: string }[];
};
export type Subcategory = { _id: string; name: string; category?: string };
