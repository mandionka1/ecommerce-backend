
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true, 
    },
    productPrice: {
      type: Number,
      required: true, 
    },
   
    productDescription: {
      type: String,
      default: "",
    },
    productImage: {
      type: String,
      default: "",
    },
    productCategory : {
      type: mongoose.Schema.Types.ObjectId, ref: "Category"
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;



