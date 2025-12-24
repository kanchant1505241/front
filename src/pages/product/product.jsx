// import React, { useEffect, useState } from 'react'
// import axios from 'axios'
// import { Link } from 'react-router-dom'
// import NavBar from '../../components/NavBar'
// import { Button } from '@/components/ui/button'


// const Product = () => {
//     const [products, setProduct] = useState([])

//     const fetchProduct = async () => {
//         const result = await axios.get('http://localhost:3600/product/getAllProduct')

//         setProduct(result.data.data)

//         console.log(products);
//     }


//     useEffect(() => {
//         fetchProduct()
//     }, [])
//     return (
//         <div>
//                 <NavBar/>

//             <div class="text-center p-10">
//                 <h1 class="font-bold text-4xl mb-4">Getting all Product</h1>
//             </div>

//             <section id="Projects"
//                 class="w-fit mx-auto grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 justify-items-center justify-center gap-y-20 gap-x-14 mt-10 mb-5">

//                 {
                        

//                     products.map((product, idx) => (
//                         <div key={idx} class="w-72 bg-white shadow-md rounded-xl duration-500 hover:scale-105 hover:shadow-xl">
                            
// <Button>Button of shadcn</Button>

//                             {/* linking product page */}
//                             <Link to={`/Product/${product._id}`}>
//                                 <img src={product.image ? product.image : "https://images.unsplash.com/photo-1646753522408-077ef9839300?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwcm9maWxlLXBhZ2V8NjZ8fHxlbnwwfHx8fA%3D%3D&auto=format&fit=crop&w=500&q=60"}


//                                     alt="Product" class="h-80 w-72 object-cover rounded-t-xl" />
//                                 <div class="px-4 py-3 w-72">
//                                     <span class="text-gray-400 mr-3 uppercase text-xs">{product.brand}</span>
//                                     <p class="text-lg font-bold text-black truncate block capitalize">{product.Name}</p>
//                                     <div class="flex items-center">
//                                         <p class="text-lg font-semibold text-black cursor-auto my-3">{product.price}</p>
//                                         <del>
//                                             <p class="text-sm text-gray-600 cursor-auto ml-2">{product.price}</p>
//                                         </del>
//                                         <div class="ml-auto"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
//                                             fill="currentColor" class="bi bi-bag-plus" viewBox="0 0 16 16">
//                                             <path fill-rule="evenodd"
//                                                 d="M8 7.5a.5.5 0 0 1 .5.5v1.5H10a.5.5 0 0 1 0 1H8.5V12a.5.5 0 0 1-1 0v-1.5H6a.5.5 0 0 1 0-1h1.5V8a.5.5 0 0 1 .5-.5z" />
//                                             <path
//                                                 d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
//                                         </svg></div>
//                                     </div>
//                                 </div>
//                             </Link>
//                         </div>



//                     ))
//                 }
//             </section>

//         </div>
//     )
// }

// export default Product



import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'
import NavBar from '../../components/NavBar'
import { Button } from '@/components/ui/button'

const Product = () => {
    const{id}=useParams
const token=localStorage.getItem('token')

    const [products, setProducts] = useState([])

    const fetchProduct = async () => {
        try {
            const result = await axios.get('http://localhost:3600/product/getAllProduct',{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            })
            // Ensure you are accessing the correct data path from your API response
            setProducts(result.data.data)
        } catch (error) {
            console.error("Error fetching products:", error)
        }
    }

    useEffect(() => {
        fetchProduct()
    }, [])

    return (
        <div>
            <NavBar />
            <div className="text-center p-10">
                <h1 className="font-bold text-4xl mb-4">Getting all Products</h1>
            </div>

            <section id="Projects"
                className="w-fit mx-auto grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 justify-items-center justify-center gap-y-20 gap-x-14 mt-10 mb-5">

                {products && products.map((product, idx) => (
                    <div key={idx} className="w-72 bg-white shadow-md rounded-xl duration-500 hover:scale-105 hover:shadow-xl">
                        
                        <Link to={`/product/${product._id}`}>
                            {/* FIX 1: Schema uses "images" array. We take the first one or a fallback */}
                            <img 
                                src={product.images && product.images.length > 0 
                                    ? product.images[0].url 
                                    : "https://images.unsplash.com/photo-1646753522408-077ef9839300?auto=format&fit=crop&w=500&q=60"}
                                alt="Product" 
                                className="h-80 w-72 object-cover rounded-t-xl" 
                            />
                            
                            <div className="px-4 py-3 w-72">
                                {/* Brand isn't in your schema, so we show Category instead */}
                                <span className="text-gray-400 mr-3 uppercase text-xs">{product.category}</span>
                                
                                {/* FIX 2: Schema uses lowercase "name", not "Name" */}
                                <p className="text-lg font-bold text-black truncate block capitalize">{product.name}</p>
                                
                                <div className="flex items-center">
                                    <p className="text-lg font-semibold text-black cursor-auto my-3">${product.price}</p>
                                    
                                    <div className="ml-auto">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-bag-plus" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M8 7.5a.5.5 0 0 1 .5.5v1.5H10a.5.5 0 0 1 0 1H8.5V12a.5.5 0 0 1-1 0v-1.5H6a.5.5 0 0 1 0-1h1.5V8a.5.5 0 0 1 .5-.5z" />
                                            <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </section>
        </div>
    )
}

export default Product
