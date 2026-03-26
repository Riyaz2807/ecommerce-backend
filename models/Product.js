const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  slug: String,
  description: String,
  short_description: String,
  sku: String,

  category_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  },

  subcategory_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subcategory"
  },

  tags: [String],

  price: Number,
  sale_price: Number,
  cost_price: Number,

  images: [String],
  videos: [String],

  average_rating: Number,
  review_count: Number,
  reviews_enabled: Boolean,

  status: {
    type: String,
    enum: ["Active", "Draft", "Archived"]
  },

  is_featured: Boolean,
  is_new_arrival: Boolean,
  is_best_seller: Boolean,

  visibility: {
    type: String,
    enum: ["Public", "Hidden", "Private"]
  },

  published_at: Date,

  weight: Number,
  length: Number,
  width: Number,
  height: Number,

  is_free_shipping: Boolean,
  shipping_class: String,

  meta_title: String,
  meta_description: String,
  search_keywords: [String],

  stock_quantity: Number,
  stock_status: String,
  manage_stock: Boolean,
  low_stock_threshold: Number,
  warehouse_location: String

}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);