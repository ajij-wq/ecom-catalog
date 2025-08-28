import { useEffect, useState } from 'react'
import './App.css'
import ProductList from './ProductList';
import CategoryFilter from './CategoryFilter';
import Navabar from './Navabar';
import Footer from './Footer';

function App() {
  const [products,setProducts]=useState([]);
  const [categories,setCategories]=useState([]);

  const [selectedCategory,setSelectedCategory]=useState(null);
  const [searchTerm,setSearchTerm]=useState("");
  const [sortOrder,setSortOrder]=useState("asc");


  useEffect(()=>{
  fetch('http://localhost:1112/api/products')
  .then(response=> response.json())
  .then(data => setProducts(data));
  fetch('http://localhost:1112/api/categories')
  .then(response=> response.json())
  .then(data => setCategories(data));
  },[]);
    
  let handleSearch =(event)=>{
    setSearchTerm(event.target.value);
  };

  let handleSortChange=(event)=>{
     setSortOrder(event.target.value);
  };
  let handleCategorySelect=(categoryId)=>{
     setSelectedCategory(categoryId ? Number(categoryId ) :null);
  };

  

  const filteredProducts = products
  .filter(product => {
    // Category filter
    const categoryMatch = selectedCategory ? product.category?.id === selectedCategory : true;
    // Search filter (case-insensitive)
    const searchMatch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  })
  .sort((a, b) => {
    // Sort by price
    const priceA = a.price;
    const priceB = b.price;
    return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
  });
   
  return (
    <>
        <Navabar></Navabar>
    <div className='container'> 
    <h1 className='my-4'>Product Catalog</h1>

       <div className='row align-items-center mb-4'>
          
         <div className='col-md-3 col-sm-12 mb-3'>
              <CategoryFilter categories={categories} onSelect={handleCategorySelect}></CategoryFilter>
         </div>

          <div   className='col-md-5 col-sm-12 mb-3'>
            <input type="text" className='form-control'  placeholder='search ' onChange={handleSearch} /> 

          </div>
          <div className='col-md-4 col-sm-12 mb-2'>
            <select className='form-control' onChange={handleSortChange}>
              <option value="asc">Sort by Price : Low to High</option>
              <option value="desc">Sort by Price : High to Low</option>
            </select>

          </div>

       </div>

     <div>
      {filteredProducts.length ? (
        //displayy products
          <ProductList products={filteredProducts}></ProductList>
      ) :(
        //no products founds
        <p>No products found</p>
      )}
     </div>
       
    </div>
       <Footer></Footer>
    </>
  )
}

export default App
