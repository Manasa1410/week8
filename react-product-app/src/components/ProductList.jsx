import React from 'react'
import {useEffect,useState} from 'react'
import { useNavigate } from 'react-router'
import Form from './Form'

function ProductList() {

  let [products,setProducts]=useState([])
  let [loading,setLoading]=useState(true)
  let [error,setError] = useState(null)
  const navigate=useNavigate()
  let [searchtype,setSearchType]=useState("title")

  //navigate to product component
  const gotoProduct=(productObj)=>{
    //navigation logic
    //while navigating,transfer product obj too
       navigate('/product',{state:{product:productObj}})
  }
  

  useEffect(()=>{
    async function getProducts() {
      setLoading(true)
      try{
      let res=await fetch("https://fakestoreapi.com/products")
      if(res.status === 200){
        let productsData= await res.json();
        setProducts(productsData);
      }
      else{
        throw new Error("failed to fetch")
      }
    }catch (err) {
      setError(err)
    }finally{
      setLoading(false)
    }
  }
  getProducts()
},[]);
if(loading===true){
  return <p>Loading...</p>
}
if(error!==null){
  return <p>{error.message}</p>
}

const searchvalue=(e)=>{
  const item=e.target.value.toLowerCase()
  const filteredproducts=products.filter((productObj)=>{
    if(searchtype==='title'){
     return productObj.title.toLowerCase().includes(item)
}
else{
  return productObj.category.toLowerCase().includes(item)
}
})
  setProducts(filteredproducts)
}


  return (
  
     <div>
      <Form searchvalue={searchvalue} setSearchType={setSearchType}/>
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 mt-10 text-center'>
      {products.map((productObj) => (
        <div key={productObj.id} className='shadow-md p-10 rounded-2xl' onClick={()=>gotoProduct(productObj)}>
          <img
            src={productObj.image}
            className='h-44 object-contain block mx-auto mb-10'
            alt={productObj.title}
          />
          <p>{productObj.title}</p>
        </div>
      ))}
    </div>
    </div>
  )
}

export default ProductList