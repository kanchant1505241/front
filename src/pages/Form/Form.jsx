// import React, { useEffect, useState } from "react";
// import axios from 'axios'
// import { Toaster, toast } from 'sonner';
// import { useNavigate } from "react-router-dom";
// import NavBar from "../../components/NavBar";

// const Form = () => {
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
      
//       <NavBar/>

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

// export default Form




// import React, { useEffect, useState } from "react";
// import axios from 'axios';
// import { Toaster, toast } from 'sonner';
// import { useNavigate } from "react-router-dom";
// import NavBar from "../../components/NavBar";

// import React, { useEffect, useState } from "react";
// import axios from 'axios';
// import { Toaster, toast } from 'sonner';
// import { useNavigate } from "react-router-dom";
// import NavBar from "../../components/NavBar";

// const Form = () => {
//   const navigate = useNavigate();

//   // Basic States
//   const [name, setName] = useState('');
//   const [price, setPrice] = useState('');
//   const [description, setDescription] = useState('');
//   // Added 'Clothing' to default options
//   const [category, setCategory] = useState('Drones'); 
//   const [stock, setStock] = useState(0);
//   const [features, setFeatures] = useState('');

//   // NEW: Clothing States
//   const [colors, setColors] = useState(''); // comma separated: Red, Blue, Black
//   const [sizes, setSizes] = useState('');   // comma separated: S, M, L, XL

//   // Specifications States
//   const [weight, setWeight] = useState('');
//   const [dimensions, setDimensions] = useState('');
//   const [power, setPower] = useState('');
//   const [compatibility, setCompatibility] = useState('');

//   // Images State
//   const [images, setImages] = useState([]);

//   const handleImage = (event) => {
//     setImages(Array.from(event.target.files));
//   };

//   const submitHandler = async (e) => {
//     e.preventDefault();

//     const body = new FormData();
//     body.append('name', name);
//     body.append('price', price);
//     body.append('description', description);
//     body.append('category', category);
//     body.append('stock', stock);

//     // 1. Multiple Images
//     images.forEach((file) => {
//       body.append('images', file);
//     });

//     // 2. Features (Array)
//     body.append('features', features); // Backend controller should use .split(',')

//     // 3. NEW: Colors and Sizes (Optional)
//     if (colors.trim()) body.append('colors', colors);
//     if (sizes.trim()) body.append('sizes', sizes);

//     // 4. Specifications
//     body.append('specifications[weight]', weight);
//     body.append('specifications[dimensions]', dimensions);
//     body.append('specifications[power]', power);
//     body.append('specifications[compatibility]', compatibility);

//     try {
//       const response = await axios.post('http://localhost:3600/product/createProduct', body, {
//         headers: { 'Content-Type': 'multipart/form-data' }
//       });

//       if (response.status === 201) {
//         toast.success(response.data.message || 'Successfully created');
//         setTimeout(() => navigate('/product'), 1500);
//       }
//     } catch (error) {
//         console.log(error)
//       toast.error(error.response?.data?.error || 'Error occurred during creation');
//     }
//   };

//   return (
//     <div className="min-h-screen w-full flex flex-col justify-center items-center bg-[#fbfbff] py-10">
//       <NavBar />

//       <form
//         onSubmit={submitHandler}
//         className="border-2 border-purple-50 bg-white rounded-[40px] gap-4 flex flex-col p-10 w-full max-w-2xl shadow-xl shadow-purple-50 mt-16"
//       >
//         <h2 className="text-3xl font-black text-center text-gray-800 italic">
//             CREATE <span className="text-purple-600">PRODUCT</span>
//         </h2>

//         {/* Name & Category */}
//         <div className="grid grid-cols-2 gap-4">
//           <div className="flex flex-col">
//             <label className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-1">Product Name</label>
//             <input type="text" onChange={(e) => setName(e.target.value)} placeholder="e.g. Quantum Arm" className="border-2 border-gray-100 focus:border-purple-400 outline-none rounded-xl p-3 transition-all" required />
//           </div>
//           <div className="flex flex-col">
//             <label className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-1">Category</label>
//             <select onChange={(e) => setCategory(e.target.value)} className="border-2 border-gray-100 rounded-xl p-3 outline-none focus:border-purple-400">
//               {['Drones', 'Robotic Arms', 'Sensors', 'Kits', 'Clothing', 'Other'].map(cat => (
//                 <option key={cat} value={cat}>{cat}</option>
//               ))}
//             </select>
//           </div>
//         </div>

//         {/* Price & Stock */}
//         <div className="grid grid-cols-2 gap-4">
//           <div className="flex flex-col">
//             <label className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-1">Price ($)</label>
//             <input type="number" onChange={(e) => setPrice(e.target.value)} placeholder="299" className="border-2 border-gray-100 rounded-xl p-3 outline-none" required />
//           </div>
//           <div className="flex flex-col">
//             <label className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-1">Stock Units</label>
//             <input type="number" onChange={(e) => setStock(e.target.value)} placeholder="50" className="border-2 border-gray-100 rounded-xl p-3 outline-none" />
//           </div>
//         </div>

//         {/* NEW: Dynamic Sections (Colors/Sizes) */}
//         <div className="p-5 bg-purple-50 rounded-[25px] border border-purple-100 space-y-4">
//             <h3 className="font-black text-purple-700 text-sm uppercase italic">Clothing / Variant Details</h3>
//             <div className="grid grid-cols-2 gap-3">
//                 <input type="text" placeholder="Colors (Red, Blue, Black)" onChange={(e) => setColors(e.target.value)} className="p-3 border-2 border-white rounded-xl outline-none focus:border-purple-300" />
//                 <input type="text" placeholder="Sizes (S, M, L, XL)" onChange={(e) => setSizes(e.target.value)} className="p-3 border-2 border-white rounded-xl outline-none focus:border-purple-300" />
//             </div>
//             <p className="text-[10px] text-purple-400 font-bold">* Leave empty for robotics items</p>
//         </div>

//         {/* Specifications Section */}
//         <div className="p-5 bg-blue-50 rounded-[25px] border border-blue-100 space-y-4">
//           <h3 className="font-black text-blue-700 text-sm uppercase italic">Robotics Specifications</h3>
//           <div className="grid grid-cols-2 gap-3">
//             <input type="text" placeholder="Weight (kg)" onChange={(e) => setWeight(e.target.value)} className="p-3 border-2 border-white rounded-xl outline-none" />
//             <input type="text" placeholder="Dimensions" onChange={(e) => setDimensions(e.target.value)} className="p-3 border-2 border-white rounded-xl outline-none" />
//             <input type="text" placeholder="Power (V/W)" onChange={(e) => setPower(e.target.value)} className="p-3 border-2 border-white rounded-xl outline-none" />
//             <input type="text" placeholder="Compatibility (ROS, Arduino)" onChange={(e) => setCompatibility(e.target.value)} className="p-3 border-2 border-white rounded-xl outline-none" />
//           </div>
//           <p className="text-[10px] text-blue-400 font-bold">* Leave empty for clothing items</p>
//         </div>

//         <label className="font-bold text-xs uppercase tracking-widest text-gray-400">Description</label>
//         <textarea onChange={(e) => setDescription(e.target.value)} className="border-2 border-gray-100 rounded-xl p-3 h-24 outline-none" required />

//         <label className="font-bold text-xs uppercase tracking-widest text-gray-400">Images</label>
//         <input type="file" multiple onChange={handleImage} className="border-2 border-dashed border-purple-100 p-6 rounded-xl cursor-pointer text-gray-400 font-medium" />

//         <input
//           type="submit"
//           value="PUBLISH PRODUCT"
//           className="bg-purple-600 text-white font-black rounded-2xl p-4 hover:bg-purple-700 cursor-pointer transition-all shadow-lg shadow-purple-100 mt-4 active:scale-95"
//         />
//       </form>

//       <Toaster position="top-right" richColors />
//     </div>
//   );
// }

// export default Form;


// const Form = () => {
//   const navigate = useNavigate();

//   // Basic States
//   const [name, setName] = useState('');
//   const [price, setPrice] = useState('');
//   const [description, setDescription] = useState('');
//   const [category, setCategory] = useState('Drones'); // Default enum value
//   const [stock, setStock] = useState(0);
//   const [features, setFeatures] = useState('');

//   // Specifications States (Nested Object)
//   const [weight, setWeight] = useState('');
//   const [dimensions, setDimensions] = useState('');
//   const [power, setPower] = useState('');
//   const [compatibility, setCompatibility] = useState('');

//   // Multiple Images State (Matches req.files in controller)
//   const [images, setImages] = useState([]);

//   const handleImage = (event) => {
//     setImages(Array.from(event.target.files)); // Store as array for multiple files
//   };

//   const submitHandler = async (e) => {
//     e.preventDefault();

//     const body = new FormData();
//     body.append('name', name);
//     body.append('price', price);
//     body.append('description', description);
//     body.append('category', category);
//     body.append('stock', stock);

//     // 1. Append Multiple Images (req.files)
//     images.forEach((file) => {
//       body.append('images', file);
//     });

//     // 2. Append Features (Array)
//     features.split(',').forEach(f => {
//       if (f.trim()) body.append('features[]', f.trim());
//     });

//     // 3. Append Specifications (Nested Object notation)
//     body.append('specifications[weight]', weight);
//     body.append('specifications[dimensions]', dimensions);
//     body.append('specifications[power]', power);
    
//     // 4. Compatibility Array inside Specifications
//     compatibility.split(',').forEach(c => {
//       if (c.trim()) body.append('specifications[compatibility][]', c.trim());
//     });

//     try {
//       const response = await axios.post('http://localhost:3600/product/createProduct', body, {
//         headers: { 'Content-Type': 'multipart/form-data' }
//       });

//       // Your controller sends 201 for success
//       if (response.status === 201) {
//         toast.success(response.data.message || 'Successfully created');
//         setTimeout(() => navigate('/product'), 1500); // Redirect to list
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.error || 'Error occurred during creation');
//     }
//   };

//   return (
//     <div className="min-h-screen w-full flex flex-col justify-center items-center bg-gray-50 py-10">
//       <NavBar />

//       <form
//         onSubmit={submitHandler}
//         className="border-2 border-gray-200 bg-white rounded-[30px] gap-4 flex flex-col p-10 w-full max-w-2xl shadow-lg mt-16"
//       >
//         <h2 className="text-2xl font-bold text-center text-gray-800">Create New Product</h2>

//         <div className="grid grid-cols-2 gap-4">
//           <div className="flex flex-col">
//             <label className="font-semibold">Product Name:</label>
//             <input type="text" onChange={(e) => setName(e.target.value)} placeholder="Name" className="border-2 border-gray-300 rounded-lg p-2" required />
//           </div>
//           <div className="flex flex-col">
//             <label className="font-semibold">Category:</label>
//             <select onChange={(e) => setCategory(e.target.value)} className="border-2 border-gray-300 rounded-lg p-2">
//               {['Drones', 'Robotic Arms', 'Sensors', 'Kits', 'Other'].map(cat => (
//                 <option key={cat} value={cat}>{cat}</option>
//               ))}
//             </select>
//           </div>
//         </div>

//         <div className="grid grid-cols-2 gap-4">
//           <div className="flex flex-col">
//             <label className="font-semibold">Price:</label>
//             <input type="number" onChange={(e) => setPrice(e.target.value)} placeholder="Price" className="border-2 border-gray-300 rounded-lg p-2" required />
//           </div>
//           <div className="flex flex-col">
//             <label className="font-semibold">Stock:</label>
//             <input type="number" onChange={(e) => setStock(e.target.value)} placeholder="Stock" className="border-2 border-gray-300 rounded-lg p-2" />
//           </div>
//         </div>

//         <label className="font-semibold">Description:</label>
//         <textarea onChange={(e) => setDescription(e.target.value)} placeholder="Full description" className="border-2 border-gray-300 rounded-lg p-2 h-24" required />

//         <label className="font-semibold">Features (comma separated):</label>
//         <input type="text" onChange={(e) => setFeatures(e.target.value)} placeholder="Feature 1, Feature 2" className="border-2 border-gray-300 rounded-lg p-2" />

//         <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
//           <h3 className="font-bold text-blue-800 mb-2">Specifications</h3>
//           <div className="grid grid-cols-2 gap-2">
//             <input type="text" placeholder="Weight" onChange={(e) => setWeight(e.target.value)} className="p-2 border rounded" />
//             <input type="text" placeholder="Dimensions" onChange={(e) => setDimensions(e.target.value)} className="p-2 border rounded" />
//             <input type="text" placeholder="Power" onChange={(e) => setPower(e.target.value)} className="p-2 border rounded" />
//             <input type="text" placeholder="Compatibility (comma separated)" onChange={(e) => setCompatibility(e.target.value)} className="p-2 border rounded" />
//           </div>
//         </div>

//         <label className="font-semibold">Images:</label>
//         <input type="file" multiple onChange={handleImage} className="border-2 border-dashed border-gray-300 p-4 rounded-lg cursor-pointer" />

//         <input
//           type="submit"
//           value="Create Product"
//           className="bg-blue-600 text-white font-bold rounded-lg p-3 hover:bg-blue-700 cursor-pointer transition-colors mt-4"
//         />
//       </form>

//       <Toaster position="top-right" />
//     </div>
//   );
// }

// export default Form;













import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Toaster, toast } from 'sonner';
import { useNavigate } from "react-router-dom";
import NavBar from "../../components/NavBar";

const Form = () => {
  const navigate = useNavigate();

  // Basic States
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Drones'); 
  const [stock, setStock] = useState(0);
  const [features, setFeatures] = useState('');

  // Clothing States
  const [colors, setColors] = useState(''); 
  const [sizes, setSizes] = useState('');   

  // Specifications States
  const [weight, setWeight] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [power, setPower] = useState('');
  const [compatibility, setCompatibility] = useState('');

  // Images State
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]); 

  const handleImage = (event) => {
    const files = Array.from(event.target.files);
    setImages(files);

    // Generate temporary URLs for the split-view preview
    const filePreviews = files.map(file => URL.createObjectURL(file));
    setPreviews(filePreviews);
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const body = new FormData();
    body.append('name', name);
    body.append('price', price);
    body.append('description', description);
    body.append('category', category);
    body.append('stock', stock);

    // 1. Multiple Images
    images.forEach((file) => {
      body.append('images', file);
    });

    // 2. Features
    body.append('features', features); 

    // 3. Colors and Sizes
    if (colors.trim()) body.append('colors', colors);
    if (sizes.trim()) body.append('sizes', sizes);

    // 4. Specifications
    body.append('specifications[weight]', weight);
    body.append('specifications[dimensions]', dimensions);
    body.append('specifications[power]', power);
    body.append('specifications[compatibility]', compatibility);

    try {
      const response = await axios.post('http://localhost:3600/product/createProduct', body, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.status === 201) {
        toast.success(response.data.message || 'Successfully created');
        setTimeout(() => navigate('/product'), 1500);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.error || 'Error occurred during creation');
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-[#fbfbff] py-10">
      <NavBar />

      <form
        onSubmit={submitHandler}
        className="border-2 border-purple-50 bg-white rounded-[40px] gap-4 flex flex-col p-10 w-full max-w-2xl shadow-xl shadow-purple-50 mt-16"
      >
        <h2 className="text-3xl font-black text-center text-gray-800 italic uppercase">
            Create <span className="text-purple-600">Product</span>
        </h2>

        {/* Name & Category */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-1">Product Name</label>
            <input type="text" onChange={(e) => setName(e.target.value)} placeholder="e.g. Quantum Arm" className="border-2 border-gray-100 focus:border-purple-400 outline-none rounded-xl p-3 transition-all" required />
          </div>
          <div className="flex flex-col">
            <label className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-1">Category</label>
            <select onChange={(e) => setCategory(e.target.value)} className="border-2 border-gray-100 rounded-xl p-3 outline-none focus:border-purple-400">
              {['Drones', 'Robotic Arms', 'Sensors', 'Kits', 'Clothing', 'Other'].map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Price & Stock */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-1">Price ($)</label>
            <input type="number" onChange={(e) => setPrice(e.target.value)} placeholder="299" className="border-2 border-gray-100 rounded-xl p-3 outline-none" required />
          </div>
          <div className="flex flex-col">
            <label className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-1">Stock Units</label>
            <input type="number" onChange={(e) => setStock(e.target.value)} placeholder="50" className="border-2 border-gray-100 rounded-xl p-3 outline-none" />
          </div>
        </div>

        {/* Clothing / Variant Details */}
        <div className="p-5 bg-purple-50 rounded-[25px] border border-purple-100 space-y-4">
            <h3 className="font-black text-purple-700 text-sm uppercase italic">Clothing / Variant Details</h3>
            <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="Colors (Red, Blue, Black)" onChange={(e) => setColors(e.target.value)} className="p-3 border-2 border-white rounded-xl outline-none focus:border-purple-300" />
                <input type="text" placeholder="Sizes (S, M, L, XL)" onChange={(e) => setSizes(e.target.value)} className="p-3 border-2 border-white rounded-xl outline-none focus:border-purple-300" />
            </div>
        </div>

        {/* Robotics Specifications Section */}
        <div className="p-5 bg-blue-50 rounded-[25px] border border-blue-100 space-y-4">
          <h3 className="font-black text-blue-700 text-sm uppercase italic">Robotics Specifications</h3>
          <div className="grid grid-cols-2 gap-3">
            <input type="text" placeholder="Weight (kg)" onChange={(e) => setWeight(e.target.value)} className="p-3 border-2 border-white rounded-xl outline-none" />
            <input type="text" placeholder="Dimensions" onChange={(e) => setDimensions(e.target.value)} className="p-3 border-2 border-white rounded-xl outline-none" />
            <input type="text" placeholder="Power (V/W)" onChange={(e) => setPower(e.target.value)} className="p-3 border-2 border-white rounded-xl outline-none" />
            <input type="text" placeholder="Compatibility (ROS, Arduino)" onChange={(e) => setCompatibility(e.target.value)} className="p-3 border-2 border-white rounded-xl outline-none" />
          </div>
        </div>

        <label className="font-bold text-xs uppercase tracking-widest text-gray-400">Description</label>
        <textarea onChange={(e) => setDescription(e.target.value)} className="border-2 border-gray-100 rounded-xl p-3 h-24 outline-none" required />

        {/* --- SPLIT IMAGE SECTION --- */}
        <div className="space-y-4">
          <label className="font-bold text-xs uppercase tracking-widest text-gray-400">Product Media</label>
          <input 
            type="file" 
            multiple 
            onChange={handleImage} 
            className="w-full border-2 border-dashed border-purple-100 p-6 rounded-xl cursor-pointer text-gray-400 font-medium" 
          />

          {previews.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-50 rounded-[30px] border border-gray-100">
              
              {/* SECTION 1: MAIN IMAGE */}
              <div className="flex flex-col items-center border-r-0 md:border-r border-gray-200 pr-0 md:pr-6">
                <span className="text-[10px] font-black text-purple-600 uppercase mb-3 italic">Main (Cart Display)</span>
                <div className="w-32 h-32 rounded-[20px] border-4 border-white overflow-hidden shadow-md">
                  <img src={previews[0]} alt="Main" className="w-full h-full object-cover" />
                </div>
              </div>

              {/* SECTION 2: THUMBNAILS */}
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-black text-blue-600 uppercase mb-3 italic">Gallery Thumbnails</span>
                <div className="flex gap-2 flex-wrap justify-center">
                  {previews.slice(1).map((url, i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-sm">
                      <img src={url} alt="thumbnail" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  {previews.length === 1 && <p className="text-[10px] text-gray-300 italic">No extra thumbnails</p>}
                </div>
              </div>

            </div>
          )}
        </div>

        <input
          type="submit"
          value="PUBLISH PRODUCT"
          className="bg-purple-600 text-white font-black rounded-2xl p-4 hover:bg-purple-700 cursor-pointer transition-all shadow-lg shadow-purple-100 mt-4 active:scale-95 uppercase tracking-widest"
        />
      </form>

      <Toaster position="top-right" richColors />
    </div>
  );
}

export default Form;