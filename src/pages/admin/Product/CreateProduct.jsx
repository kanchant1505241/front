
import React, { useState } from "react";
import axios from 'axios';
import { Toaster, toast } from 'sonner';

const CreateProduct = () => {
  // Basic Fields
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Drones');
  const [stock, setStock] = useState(0);

  // Arrays and Objects
  const [features, setFeatures] = useState(""); // We'll split this by comma
  const [weight, setWeight] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [images, setImages] = useState([]); // Multiple images

  const handleImageChange = (e) => {
    setImages([...e.target.files]); // Store array of files
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const body = new FormData();
    body.append('name', name);
    body.append('price', price);
    body.append('description', description);
    body.append('category', category);
    body.append('stock', stock);

    // 1. Handle Multiple Images (req.files)
    images.forEach((file) => {
      body.append('images', file); 
    });

    // 2. Handle Features (Array)
    // Converts "GPS, Autopilot" -> ["GPS", "Autopilot"]
    const featuresArray = features.split(',').map(f => f.trim()).filter(f => f !== "");
    featuresArray.forEach(feature => body.append('features[]', feature));

    // 3. Handle Specifications (Nested Object)
    body.append('specifications[weight]', weight);
    body.append('specifications[dimensions]', dimensions);

    try {
      const response = await axios.post('http://localhost:3600/product/createProduct', body, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.status === 201) {
        toast.success('Product created successfully!');
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Product failed to create');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex justify-center">
      <form onSubmit={submitHandler} className="bg-white p-8 rounded-xl shadow-md w-full max-w-2xl flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Add New Tech Product</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="text-sm font-medium">Product Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="border p-2 rounded" required />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded">
              {['Drones', 'Robotic Arms', 'Sensors', 'Kits', 'Other'].map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="text-sm font-medium">Price ($)</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="border p-2 rounded" required />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium">Stock Quantity</label>
            <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} className="border p-2 rounded" />
          </div>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium">Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="border p-2 rounded h-24" required />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium">Features (separate by commas)</label>
          <input type="text" value={features} onChange={(e) => setFeatures(e.target.value)} placeholder="e.g. Waterproof, 4K Camera, WiFi" className="border p-2 rounded" />
        </div>

        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="text-sm font-bold mb-2">Specifications</p>
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Weight (e.g. 1.2kg)" value={weight} onChange={(e) => setWeight(e.target.value)} className="border p-2 rounded" />
            <input type="text" placeholder="Dimensions" value={dimensions} onChange={(e) => setDimensions(e.target.value)} className="border p-2 rounded" />
          </div>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium">Upload Images (Multiple)</label>
          <input type="file" multiple onChange={handleImageChange} className="mt-1" />
          <p className="text-xs text-gray-500">{images.length} files selected</p>
        </div>

        <button type="submit" className="bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition">
          Create Product
        </button>
      </form>
      <Toaster position="bottom-right" />
    </div>
  );
};

export default CreateProduct;











// import React, { useEffect, useState } from "react";
// import axios from 'axios'
// import { Toaster, toast } from 'sonner';
// import { useNavigate } from "react-router-dom";
// // import NavBar from "../../components/NavBar";

// const CreateProduct = () => {
//   const [name, setName] = useState('');
//   const [price, setPrice] = useState('');
//   const [description, setDescription] = useState('');
//   const[image,setimage] =useState('');


//   const namechange = (event) => {
//     setName(event.target.value);
//   };

//   const pricechange = (event) => {
//     setPrice(event.target.value);
//   };

//   const descriptionchange = (event) => {
//     setDescription(event.target.value);
//   };
//   const handleImage = (event) => {
//     setimage(event.target.files[0]);
//   };



  
// // for login
//   const navigate= useNavigate()

//   const checklogin=()=>{

//   // to change from json to object
//   const user=JSON.parse(localStorage.getItem('user'))

//   if(!user){
//     toast.error("login required to create product")
//     navigate('/login')
//     return
//   }

//   // if(user?.data?.role !='ADMIN'){
//   //   toast.error("not admin, first login")
//   //   navigate('/login')
//   //   return
//   // }
//   }

//   useEffect(()=>{
//     // checklogin()
//   },[])



//   const submitHandler =async (e) => {
//     e.preventDefault();


//     //  checklogin()


//     // const productData = {
//     //   name,
//     //   price,
//     //   description,
//     //   image
//     // };

//     const body=new FormData()
//     body.append('name', name)
//     body.append('price',price)
//     body.append('description', description)
//     body.append('image', image)
//     body.append()


//     const response = await axios.post('http://localhost:3600/product/createProduct',body)


//     if(response.status != 200){
//       toast.error('error occured to crreate')
//     }
//     if(response.status==200){
//       toast.success('successsfully created')
//     }

//     // console.log("Product Created:", productData);

    
//   };

//   return (
//     <div className="h-[100vh] w-[100vw] flex justify-center items-center">
      
//       {/* <NavBar/> */}

//       <form
//         onSubmit={submitHandler}
//         className="border-3 border-white rounded-[50px] gap-5 flex flex-col p-20 justify-center items-center"
//       >
//         <label htmlFor="productName">Product Name:</label>
//         <input
//           type="text"
//           onChange={namechange}
//           name="name"
//           placeholder="Product Name"
//           className="border-2 border-black rounded-lg p-2"
//         />

//         <label htmlFor="price">Price:</label>
//         <input
//           type="number"
//           onChange={pricechange}
//           name="price"
//           placeholder="Price"
//           className="border-2 border-black rounded-lg p-2"
//         />

//         <label htmlFor="description">Description:</label>
//         <input
//           type="text"
//           onChange={descriptionchange}
//           name="description"
//           placeholder="Description"
//           className="border-2 border-black rounded-lg p-2"
//         />

//         {/* for image */}
//         <label htmlFor="image" >Select the image</label>
//         <input type="file" onChange={handleImage}/>

//         <input
//           type="submit"
//           value="Create Product"
//           className="bg-blue-500 text-white rounded-lg p-2 hover:bg-blue-700 cursor-pointer"
//         />
//       </form>

//        <Toaster />
       
       
//     </div>
    
//   )
// }

// export default CreateProduct
