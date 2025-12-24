// import { Button } from '@/components/ui/button'
// import axios from 'axios'
// import React, { useEffect, useState } from 'react'
// import { Link, useParams } from 'react-router-dom'


// const  productDetails=()=> {

//     const params= useParams()
//     const {id} =params

//     const [products, setProduct]= useState(" ")

//      const fetchProduct = async () => {
//         const result = await axios.get(`http://localhost:3600/product/findById/${id}`)

//         setProduct(result.data.data)

//         console.log(products);
//     }


//     useEffect(() => {
//         fetchProduct()
//     }, [])

//   return (

//     <div>
//  <Button>Hello</Button>


//    </div>


//    )
// }

// export default productDetails

// import { Button } from '@/components/ui/button';
// import axios from 'axios';
// import React, { useEffect, useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import NavBar from '../../components/NavBar';
// import { Toaster, toast } from 'sonner';

// const ProductDetails = () => {
//     const { id } = useParams();
//     const navigate = useNavigate();
//     const [product, setProduct] = useState(null);
//     const [loading, setLoading] = useState(true);

//     const fetchProduct = async () => {
//         try {
//             setLoading(true);
//             const result = await axios.get(`http://localhost:3600/product/findById/${id}`);
            
//             // Checking both possible response structures
//             const data = result.data.product || result.data;
//             setProduct(data);
//         } catch (error) {
//             console.error("Error fetching product details:", error);
//             toast.error("Failed to load product details");
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchProduct();
//     }, [id]);

//     if (loading) return <div className="flex justify-center items-center h-screen font-bold text-xl">Loading Product...</div>;
//     if (!product) return <div className="flex justify-center items-center h-screen font-bold text-xl text-red-500">Product Not Found</div>;

//     return (
//         <div className="min-h-screen bg-gray-50 pb-12">
//             <NavBar />
            
//             <div className="max-w-6xl mx-auto p-4 md:p-8 mt-10">
//                 <Button 
//                     variant="outline" 
//                     onClick={() => navigate(-1)} 
//                     className="mb-6 hover:bg-gray-200 transition-all"
//                 >
//                     ← Back to Products
//                 </Button>

//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white shadow-xl rounded-[30px] overflow-hidden p-8">
                    
//                     {/* Left Side: Image Gallery */}
//                     <div className="flex flex-col gap-4">
//                         <div className="rounded-2xl overflow-hidden border border-gray-100">
//                             <img 
//                                 src={product.images?.[0]?.url || "https://via.placeholder.com/600x400?text=No+Image+Found"} 
//                                 alt={product.name} 
//                                 className="w-full h-[450px] object-contain bg-gray-50"
//                             />
//                         </div>
//                         {/* Display additional thumbnails if multiple images exist */}
//                         {product.images?.length > 1 && (
//                             <div className="flex gap-2 overflow-x-auto pb-2">
//                                 {product.images.map((img, index) => (
//                                     <img 
//                                         key={index} 
//                                         src={img.url} 
//                                         className="h-20 w-20 object-cover rounded-lg border hover:border-blue-500 cursor-pointer" 
//                                         alt={`Thumbnail ${index + 1}`}
//                                     />
//                                 ))}
//                             </div>
//                         )}
//                     </div>

//                     {/* Right Side: Product Details */}
//                     <div className="flex flex-col gap-6">
//                         <div>
//                             <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
//                                 {product.category}
//                             </span>
//                             <h1 className="text-4xl font-extrabold text-gray-900 mt-2">{product.name}</h1>
//                             <p className="text-3xl font-bold text-blue-600 mt-2">${product.price}</p>
//                         </div>

//                         <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex justify-between items-center">
//                             <span className="text-blue-800 font-semibold text-sm uppercase">Current Stock</span>
//                             <span className={`text-lg font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
//                                 {product.stock > 0 ? `${product.stock} Units` : 'Out of Stock'}
//                             </span>
//                         </div>

//                         <div>
//                             <h3 className="text-lg font-bold text-gray-800 border-b pb-1">Description</h3>
//                             <p className="text-gray-600 mt-2 leading-relaxed">{product.description}</p>
//                         </div>

//                         {/* Features Section */}
//                         {product.features?.length > 0 && (
//                             <div>
//                                 <h3 className="text-lg font-bold text-gray-800 border-b pb-1">Top Features</h3>
//                                 <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
//                                     {product.features.map((feature, i) => (
//                                         <li key={i} className="flex items-center text-gray-600 text-sm">
//                                             <span className="mr-2 text-blue-500">✓</span> {feature}
//                                         </li>
//                                     ))}
//                                 </ul>
//                             </div>
//                         )}

//                         <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 rounded-xl text-lg font-bold shadow-lg transition-all">
//                             Add to Cart
//                         </Button>
//                     </div>
//                 </div>

//                 {/* Bottom Section: Specifications (Matches your Form inputs) */}
//                 {product.specifications && (
//                     <div className="mt-8 bg-white shadow-md rounded-[30px] p-8 border border-gray-100">
//                         <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//                             <span className="bg-blue-600 w-2 h-8 rounded-full mr-3"></span>
//                             Technical Specifications
//                         </h2>
                        
//                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//                             <div className="bg-gray-50 p-4 rounded-2xl">
//                                 <p className="text-gray-400 text-xs font-bold uppercase">Weight</p>
//                                 <p className="text-lg font-semibold text-gray-800">{product.specifications.weight || 'N/A'}</p>
//                             </div>
//                             <div className="bg-gray-50 p-4 rounded-2xl">
//                                 <p className="text-gray-400 text-xs font-bold uppercase">Dimensions</p>
//                                 <p className="text-lg font-semibold text-gray-800">{product.specifications.dimensions || 'N/A'}</p>
//                             </div>
//                             <div className="bg-gray-50 p-4 rounded-2xl">
//                                 <p className="text-gray-400 text-xs font-bold uppercase">Power</p>
//                                 <p className="text-lg font-semibold text-gray-800">{product.specifications.power || 'N/A'}</p>
//                             </div>
//                             <div className="bg-gray-50 p-4 rounded-2xl">
//                                 <p className="text-gray-400 text-xs font-bold uppercase">Compatibility</p>
//                                 <div className="flex flex-wrap gap-1 mt-1">
//                                     {product.specifications.compatibility?.map((item, i) => (
//                                         <span key={i} className="bg-white border border-blue-200 text-blue-700 px-2 py-1 rounded-md text-xs font-medium">
//                                             {item}
//                                         </span>
//                                     )) || <p className="text-gray-400">N/A</p>}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </div>
//             <Toaster position="top-right" />
//         </div>
//     );
// };

// export default ProductDetails;




import { Button } from '@/components/ui/button';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import NavBar from '../../components/NavBar';
import { Toaster, toast } from 'sonner';

const ProductDetails = () => {
    // STEP 1: HOOKS & STATE
    // useParams: Extracts the ID from the URL (e.g., /product/123)
    // useNavigate: Allows us to programmatically go back to the previous page
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    // STEP 2: DATA FETCHING LOGIC
    const fetchProduct = async () => {
        try {
            setLoading(true);
            // Fetching data from your backend using the ID from params
            const result = await axios.get(`http://localhost:3600/product/findById/${id}`);
            
            /* CRITICAL FIX: Your controller sends the product inside a 'product' key.
               We check result.data.product first to match your backend logic.
            */
            const data = result.data.product || result.data;
            setProduct(data);
        } catch (error) {
            console.error("Error fetching product details:", error);
            toast.error("Failed to load product details");
        } finally {
            // Stops the loading spinner regardless of success or failure
            setLoading(false);
        }
    };

    // STEP 3: LIFECYCLE
    // Runs fetchProduct whenever the ID in the URL changes
    useEffect(() => {
        fetchProduct();
    }, [id]);

    // STEP 4: CONDITIONAL RENDERING (The "Guards")
    // Shows a purple spinner while the data is traveling from the server
    if (loading) return (
        <div className="flex justify-center items-center h-screen bg-purple-50">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
        </div>
    );

    // Prevents the app from crashing if the ID is wrong or database is empty
    if (!product) return (
        <div className="flex justify-center items-center h-screen font-bold text-xl text-purple-900 bg-purple-50">
            Product Not Found
        </div>
    );

    // STEP 5: THE VIEW (UI DESIGN)
    return (
        <div className="min-h-screen bg-[#fbfaff] pb-12">
            <NavBar />
            
            <div className="max-w-6xl mx-auto p-4 md:p-8 mt-10">
                {/* Back Button: Uses 'ghost' variant for a cleaner, modern look */}
                <Button 
                    variant="ghost" 
                    onClick={() => navigate(-1)} 
                    className="mb-6 text-purple-700 hover:bg-purple-100 font-semibold"
                >
                    ← Back to Showcase
                </Button>

                {/* Main Product Card: Added a custom Purple Shadow and large rounded corners */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white shadow-[0_20px_50px_rgba(147,_51,_234,_0.1)] rounded-[40px] overflow-hidden p-10 border border-purple-50">
                    
                    {/* STEP 5a: IMAGE SECTION */}
                    <div className="flex flex-col gap-6">
                        {/* Container has a purple gradient background to make the product "pop" */}
                        <div className="rounded-[30px] overflow-hidden bg-gradient-to-br from-purple-50 to-white border border-purple-100 shadow-inner group">
                            <img 
                                // Uses optional chaining (?.) to prevent errors if images array is empty
                                src={product.images?.[0]?.url || "https://via.placeholder.com/600x400?text=No+Image+Found"} 
                                alt={product.name} 
                                className="w-full h-[480px] object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        {/* Thumbnails: Only renders if there is more than 1 image */}
                        {product.images?.length > 1 && (
                            <div className="flex gap-3 overflow-x-auto py-2">
                                {product.images.map((img, index) => (
                                    <img 
                                        key={index} 
                                        src={img.url} 
                                        className="h-24 w-24 object-cover rounded-2xl border-2 border-transparent hover:border-purple-500 cursor-pointer shadow-sm transition-all" 
                                        alt="thumbnail"
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* STEP 5b: PRODUCT INFO SECTION */}
                    <div className="flex flex-col gap-8">
                        <div>
                            {/* Category Badge: High contrast purple for visibility */}
                            <span className="bg-purple-100 text-purple-700 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em]">
                                {product.category || "Premium Tech"}
                            </span>
                            <h1 className="text-5xl font-black text-gray-900 mt-4 tracking-tight capitalize">
                                {product.name}
                            </h1>
                            <p className="text-4xl font-black text-purple-600 mt-3">
                                ${product.price}
                            </p>
                        </div>

                        {/* Inventory Card: Uses a Purple-to-Indigo gradient for a premium feel */}
                        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-5 rounded-[25px] flex justify-between items-center shadow-lg shadow-purple-200">
                            <span className="text-purple-50 font-bold text-sm uppercase tracking-widest">Inventory Status</span>
                            {/* Stock Badge: Dynamically changes text color based on stock count */}
                            <span className={`px-4 py-1 rounded-full text-sm font-black bg-white shadow-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                {product.stock > 0 ? `${product.stock} IN STOCK` : 'SOLD OUT'}
                            </span>
                        </div>

                        {/* Description: High readability with gray-500 and large text */}
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                <div className="w-1.5 h-6 bg-purple-500 rounded-full"></div>
                                Description
                            </h3>
                            <p className="text-gray-500 mt-3 leading-relaxed text-lg font-medium">
                                {product.description}
                            </p>
                        </div>

                        {/* Features: Map through the array and show them as clean purple boxes */}
                        {product.features?.length > 0 && (
                            <div>
                                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-4">
                                    <div className="w-1.5 h-6 bg-purple-500 rounded-full"></div>
                                    Key Highlights
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {product.features.map((feature, i) => (
                                        <div key={i} className="flex items-center p-3 bg-purple-50 rounded-xl border border-purple-100 hover:shadow-md transition-all">
                                            <span className="mr-3 text-purple-600 font-bold">✦</span>
                                            <span className="text-gray-700 font-semibold text-sm">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Primary Action Button: Large and bold with a purple glow effect */}
                        <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-8 rounded-[25px] text-xl font-black shadow-[0_10px_30px_rgba(147,_51,_234,_0.3)] transition-all transform hover:-translate-y-1">
                            Acquire Now
                        </Button>
                    </div>
                </div>

                {/* STEP 6: TECHNICAL SPECS (NESTED DATA) */}
                {/* Only renders if the specifications object exists in the database */}
                {product.specifications && (
                    <div className="mt-12 bg-white shadow-md rounded-[40px] p-10 border border-purple-50">
                        <h2 className="text-3xl font-black text-gray-900 mb-8 flex items-center italic">
                            <span className="text-purple-600 mr-2 uppercase">Tech</span> Specs
                        </h2>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {/* Mapping through specs for Mass, Form Factor, and Energy */}
                            {[
                                { label: 'Mass', value: product.specifications.weight },
                                { label: 'Form Factor', value: product.specifications.dimensions },
                                { label: 'Energy', value: product.specifications.power }
                            ].map((spec, idx) => (
                                <div key={idx} className="bg-[#fcfaff] p-6 rounded-[30px] border border-purple-100 group">
                                    <p className="text-purple-400 text-xs font-black uppercase tracking-widest mb-1 group-hover:text-purple-600">{spec.label}</p>
                                    <p className="text-xl font-bold text-gray-800">{spec.value || 'N/A'}</p>
                                </div>
                            ))}

                            {/* Compatibility Array: Renders as small tags inside the grid */}
                            <div className="bg-[#fcfaff] p-6 rounded-[30px] border border-purple-100 sm:col-span-2 lg:col-span-1">
                                <p className="text-purple-400 text-xs font-black uppercase tracking-widest mb-2">Systems</p>
                                <div className="flex flex-wrap gap-2">
                                    {product.specifications.compatibility?.map((item, i) => (
                                        <span key={i} className="bg-white border border-purple-200 text-purple-600 px-3 py-1 rounded-xl text-xs font-bold shadow-sm">
                                            {item}
                                        </span>
                                    )) || <p className="text-gray-400 font-bold">N/A</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            {/* RichColors toast: Makes success/error messages look much better */}
            <Toaster position="top-right" richColors />
        </div>
    );
};

export default ProductDetails;


// import { Button } from '@/components/ui/button';
// import axios from 'axios';
// import React, { useEffect, useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import NavBar from '../../components/NavBar';
// import { Toaster, toast } from 'sonner';

// const ProductDetails = () => {
//     const { id } = useParams();
//     const navigate = useNavigate();
//     const [product, setProduct] = useState(null);
//     const [loading, setLoading] = useState(true);
    
//     // This state controls which image is shown in the big box
//     const [activeImage, setActiveImage] = useState("");

//     const fetchProduct = async () => {
//         try {
//             setLoading(true);
//             const result = await axios.get(`http://localhost:3600/product/findById/${id}`);
//             const data = result.data.product || result.data;
//             setProduct(data);
            
//             // Set the first image as the default active image when page loads
//             if (data.images && data.images.length > 0) {
//                 setActiveImage(data.images[0].url);
//             }
//         } catch (error) {
//             console.error("Error fetching product details:", error);
//             toast.error("Failed to load product details");
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchProduct();
//     }, [id]);

//     if (loading) return <div className="flex justify-center items-center h-screen font-bold text-xl uppercase italic text-purple-600">Loading Product...</div>;
//     if (!product) return <div className="flex justify-center items-center h-screen font-bold text-xl text-red-500">Product Not Found</div>;

//     return (
//         <div className="min-h-screen bg-gray-50 pb-12">
//             <NavBar />
            
//             <div className="max-w-6xl mx-auto p-4 md:p-8 mt-10">
//                 <Button 
//                     variant="outline" 
//                     onClick={() => navigate(-1)} 
//                     className="mb-6 hover:bg-gray-200 border-2 border-gray-200 rounded-xl font-bold"
//                 >
//                     ← Back
//                 </Button>

//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white shadow-2xl shadow-purple-100 rounded-[40px] overflow-hidden p-8 border border-purple-50">
                    
//                     {/* LEFT SIDE: IMAGE GALLERY */}
//                     <div className="flex flex-col gap-6">
//                         {/* THE MAIN IMAGE BOX */}
//                         <div className="rounded-[30px] overflow-hidden border-2 border-gray-50 bg-white flex items-center justify-center p-4 shadow-inner">
//                             <img 
//                                 src={activeImage || (product.images?.[0]?.url)} 
//                                 alt="Main Product" 
//                                 className="w-full h-[400px] object-contain transition-all duration-500 ease-in-out"
//                             />
//                         </div>

//                         {/* THE THUMBNAILS SECTION */}
//                         <div className="flex gap-4 justify-center flex-wrap">
//                             {product.images?.map((img, index) => (
//                                 <div 
//                                     key={img._id || index} // Use MongoDB ID if available for better React tracking
//                                     onClick={() => setActiveImage(img.url)}
//                                     className={`h-20 w-20 rounded-2xl cursor-pointer transition-all duration-300 border-4 overflow-hidden shadow-sm ${
//                                         activeImage === img.url 
//                                         ? 'border-purple-600 scale-110 shadow-purple-200' 
//                                         : 'border-white hover:border-purple-100 opacity-80 hover:opacity-100'
//                                     }`}
//                                 >
//                                     <img 
//                                         src={img.url} 
//                                         className="h-full w-full object-cover" 
//                                         alt={`View ${index + 1}`}
//                                     />
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                     {/* RIGHT SIDE: PRODUCT DETAILS */}
//                     <div className="flex flex-col gap-6">
//                         <div>
//                             <span className="bg-purple-100 text-purple-700 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest italic">
//                                 {product.category}
//                             </span>
//                             <h1 className="text-4xl font-black text-gray-900 mt-4 uppercase italic leading-tight">
//                                 {product.name}
//                             </h1>
//                             <p className="text-3xl font-black text-purple-600 mt-2">${product.price}</p>
//                         </div>

//                         <div className="bg-gray-50 p-5 rounded-[25px] border border-gray-100 flex justify-between items-center">
//                             <span className="text-gray-400 font-bold text-xs uppercase tracking-tighter italic">Stock Status</span>
//                             <span className={`text-sm font-black uppercase ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
//                                 {product.stock > 0 ? `${product.stock} Units Available` : 'Sold Out'}
//                             </span>
//                         </div>

//                         <div className="space-y-2">
//                             <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest italic border-b pb-2">Description</h3>
//                             <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
//                         </div>

//                         {/* SPECIFICATIONS GRID */}
//                         {product.specifications && (
//                             <div className="grid grid-cols-2 gap-3 bg-blue-50/50 p-4 rounded-[25px] border border-blue-100">
//                                 <div className="flex flex-col">
//                                     <span className="text-[10px] font-bold text-blue-400 uppercase">Weight</span>
//                                     <span className="font-bold text-gray-700">{product.specifications.weight || 'N/A'}</span>
//                                 </div>
//                                 <div className="flex flex-col">
//                                     <span className="text-[10px] font-bold text-blue-400 uppercase">Power</span>
//                                     <span className="font-bold text-gray-700">{product.specifications.power || 'N/A'}</span>
//                                 </div>
//                             </div>
//                         )}

//                         <Button className="w-full bg-purple-600 hover:bg-black text-white py-8 rounded-[25px] text-lg font-black shadow-xl shadow-purple-100 transition-all uppercase italic active:scale-95 mt-4">
//                             ADD TO CART
//                         </Button>
//                     </div>
//                 </div>
//             </div>
//             <Toaster position="top-right" richColors />
//         </div>
//     );
// };

// export default ProductDetails;
