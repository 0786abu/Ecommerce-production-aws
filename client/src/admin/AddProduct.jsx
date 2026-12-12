import { MenuOpen } from "@mui/icons-material";
import Side_Bar from "./Side_Bar";
import { useState } from "react";
import { setCreateLoading } from "../redux/slice/productSlice";
import { useDispatch, useSelector } from "react-redux";
import { Craete_Product } from "../redux/action/productAction";

const categories = [
  "Computers Monitor & Laptop",
  "Wireless & Watches",
  "Ipad Phone & Tablets",
  "Camera Bluetooth & Headset",
  "Planer & Virtual",
  "Spinning Reel & Kettle",
  "Exercise Bike & Shaver Clean",
];
const brands = ["Sony", "Logitech", "Samsung", "Apple", "Deepcool"];

const AddProduct = () => {
  const [side, setSide] = useState(false); // Sidebar state
  const {createloading} = useSelector((state)=>state.Product);
  const [productData, setProductData] = useState({
    title: "",
    category: "",
    brand: "",
    description: "",
    price: null,
    stock: null,
    type: "",
    colors: [],
  });
  const dispatch = useDispatch();

  const [newColor, setNewColor] = useState(""); // State for the new color input

  const handleAddColor = () => {
    if (newColor.trim()) {
      setProductData((prevData) => ({
        ...prevData,
        colors: [...prevData.colors, newColor.trim()],
      }));
      setNewColor(""); // Clear input field after adding
    }
  };
  const [images ,setImages] = useState([]);
  const handlechange = (e)=>{
    const file = Array.from(e.target.files);
    setImages(file);
  }
 
  const uploadImages = async () => {
    dispatch(setCreateLoading(true));
    try {
      const uploadPromises = images.map(async (file) => {
        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", "electronic");

        const response = await fetch(
          "https://api.cloudinary.com/v1_1/dvshyja15/image/upload",
          {
            method: "POST",
            body: data,
          }
        );

        if (!response.ok) {
          throw new Error(`Failed to upload image: ${file.name}`);
        }

        const result = await response.json();
        return result.secure_url; // Return the secure URL of the uploaded image
      });

      const urls = await Promise.all(uploadPromises); // Collect all uploaded image URLs
      return urls;
    } catch (error) {
      console.error("Image upload failed:", error);
      return []; // Return an empty array in case of failure
    } finally {
      dispatch(setCreateLoading(false));
    }
  };
  

  const handlesubmit = async(e)=>{
    e.preventDefault();
    const urls = await uploadImages();
    productData.images = urls;
    dispatch(Craete_Product(productData))
    console.log(productData)
  }

  const handleRemoveColor = (index) => {
    setProductData((prevData) => ({
      ...prevData,
      colors: prevData.colors.filter((_, i) => i !== index),
    }));
  };

  return (
    <div>
      <div className="dashboard-wrapper">
        <Side_Bar side={side} setSide={setSide} />
        <div className="dashboard-side min-h-screen">
          <div className="my-2 bg-gray-800 p-2 min-[950px]:hidden text-white inline-block rounded-md">
            <MenuOpen onClick={() => setSide(!side)} />
          </div>
          <div
            className="mt-2 text-center"
            data-aos="fade-right"
            data-aos-easing="linear"
            data-aos-duration="1800"
          >
            <h2 className="text-2xl font-extrabold bg-gray-800 inline-block px-16 rounded-full text-white py-4">
              Add Product
            </h2>
          </div>
          <div className="wrapper mt-6">
            <div className="p-4 mx-auto max-w-xl bg-white font-[sans-serif]">
              <h1 className="text-2xl text-gray-800 font-bold text-center">
                Contact us
              </h1>
              <form className="mt-8 space-y-4" onSubmit={handlesubmit}>
                <input
                  type="text"
                  placeholder="Title"
                  name="title"
                  onChange={(e) =>
                    setProductData({ ...productData, title: e.target.value })
                  }
                  className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                />
                <select
                  name="category"
                  onChange={(e) =>
                    setProductData({ ...productData, category: e.target.value })
                  }
                  className="w-full text-sm text-gray-800 h-11 outline-none border bg-gray-100"
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => {
                    return (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    );
                  })}
                </select>
                <select
                  name="brand"
                  onChange={(e) =>
                    setProductData({ ...productData, brand: e.target.value })
                  }
                  className="w-full text-sm text-gray-800 h-11 outline-none border bg-gray-100"
                >
                  <option value="">Select Brand</option>
                  {brands.map((brand) => {
                    return (
                      <option key={brand} value={brand}>
                        {brand}
                      </option>
                    );
                  })}
                </select>
                <select
                  name="type"
                  onChange={(e) =>
                    setProductData({ ...productData, type: e.target.value })
                  }
                  className="w-full text-sm text-gray-800 h-11 outline-none border bg-gray-100"
                >
                  <option value="">Select Type</option>
                  <option value="Electronic">Electronic</option>
                </select>
                <input
                  type="number"
                  name="price"
                  onChange={(e) =>
                    setProductData({ ...productData, price: Number(e.target.value) })
                  }
                  placeholder="Price"
                  className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                />
                <input
                  type="number"
                  name="stock"
                  onChange={(e) =>
                    setProductData({ ...productData, stock: Number(e.target.value )})
                  }
                  placeholder="Stock min-1"
                  min={1}
                  className="w-full py-2.5 px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm outline-none transition-all"
                />
                  <input
                  type="file"
                  onChange={handlechange}
                  multiple
                  className="w-full text-gray-500 font-medium text-sm bg-gray-100 file:cursor-pointer cursor-pointer file:border-0 file:py-3 file:px-4 file:mr-4 file:bg-gray-800 file:hover:bg-gray-700 file:text-white rounded"
                />

                <div>
                  <label className="block text-gray-800 font-semibold">
                    Add Colors:
                  </label>
                  <div className="flex gap-2 mt-2">
                    <input
                      type="text"
                      value={newColor}
                      onChange={(e) => setNewColor(e.target.value)}
                      placeholder="Enter color"
                      className="w-full py-2 px-3 text-sm border bg-gray-100 outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddColor}
                      className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
                    >
                      Add
                    </button>
                  </div>
                  <ul className="mt-2">
                    {productData.colors.map((color, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center mt-1 bg-gray-100 p-2 rounded"
                      >
                        {color}
                        <button
                          type="button"
                          onClick={() => handleRemoveColor(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                              <textarea
                  placeholder="Description"
                  name="description"
                  onChange={(e) =>
                    setProductData({
                      ...productData,
                      description: e.target.value,
                    })
                  }
                  rows={4}
                  className="w-full px-4 text-gray-800 bg-gray-100 border focus:border-black focus:bg-transparent text-sm pt-3 outline-none transition-all"
                  defaultValue={""}
                />

                {/* Color input and list */}
                

                <button
                  type="submit"
                  className="text-white bg-black hover:bg-gray-900 tracking-wide text-sm px-4 py-2.5 w-full outline-none"
                >
                  {createloading ? "Loading...":"Add Product"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
