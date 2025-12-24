import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { Toaster } from 'sonner';

const ProductUpdate =() => {

      const [name, setName] = useState('');
      const [price, setPrice] = useState('');
      const [description, setDescription] = useState('');
      const[image,setimage] =useState('');


        const namechange = (event) => {
    setName(event.target.value);
  };

  const pricechange = (event) => {
    setPrice(event.target.value);
  };

  const descriptionchange = (event) => {
    setDescription(event.target.value);
  };
  const handleImage = (event) => {
    setimage(event.target.files[0]);
  };


//for fetching data
  const params =useParams()
  const{id}= params

  const fetchProduct= async () =>{
    const result = await axios.get(`http://localhost:3600/product/findById/${id}`)

    setDescription(result.data.product.description)
    setPrice(result.data.product.price)
    setName(result.data.product.name)
    setimage(result.data.product.image)
  }
  useEffect(() =>{
     fetchProduct()
     },[])



      const submitHandler =(e) => {
    e.preventDefault();
      }

  return (
     <div className="h-[100vh] w-[100vw] flex justify-center items-center">

       <form  onSubmit={submitHandler}
        className="border-3 border-white rounded-[50px] gap-5 flex flex-col p-20 justify-center items-center"
      >
        <label htmlFor="productName">Product Name:</label>
        <input type="text"
          onChange={namechange}
          name="name"
          value={name} 
          placeholder="Product Name"
          className="border-2 border-black rounded-lg p-2"
        />

        <label htmlFor="price">Price:</label>
        <input
          type="number"
          onChange={pricechange}
          name="price"
          value={price}
          placeholder="Price"
          className="border-2 border-black rounded-lg p-2"
        />

        <label htmlFor="description">Description:</label>
        <input
          type="text"
          onChange={descriptionchange}
          name="description"
          value={description}
          placeholder="Description"
          className="border-2 border-black rounded-lg p-2"
        />

        {/* for image */}
        <label htmlFor="image" >Select the image</label>
        <input type="file" 
         onChange={handleImage}/>

        <input
          type="submit"
          value="Create Product"
          className="bg-blue-500 text-white rounded-lg p-2 hover:bg-blue-700 cursor-pointer"
        />
      </form>

       <Toaster />
    </div>
  )
}

export default ProductUpdate
