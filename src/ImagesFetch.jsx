import axios from'axios'
import React,{useEffect,useState} from 'react';
const ImagesFetch = () =>{
    let [Images , setImages]= useState([])
    let[products, setProducts] = useState([])
    let[changeProducts , setProductsChange]=useState("");
    let[changeImages , setImagesChange]=useState("");

    let SearchProducts=(e)=>{
        setProductsChange(e.target.value);
    }
    let SearchImages=(e)=>{
        setImagesChange(e.target.value);
    }

 useEffect(()=>{
   
        axios.get(`https://pixabay.com/api/?key=52957925-c3d097d6caa6036c01e1fbacd&q=${changeImages}&image_type=photo&pretty=true`)
        .then(res=>setImages(res.data.hits))
        .catch(err=>console.log(err))

         fetch("https://fakestoreapi.com/products")
         .then(res=>res.json()).then(data=>setProducts(data)).catch(err=>console.log(err));
         
    },[changeImages])
    console.log(Images);
    
    return(
        <div>
            <h1>products api fething</h1>
            <input type="text" placeholder="search your products" onChange={SearchProducts} />
            {products.filter(res => res.title.toLowerCase().includes(changeProducts.toLowerCase()))
            .map(res =>(
                <p key={res.id}> {res.title}</p>
            ))}
            <hr />
             <h1>images api fething</h1>
            <input type="text" placeholder="search your images" onChange={SearchImages} />
             {Images.map(res =><img src={res.webformatURL} key={res.id} style={{width:"200px"}}></img>)}
            
        </div>

    )
}
export default ImagesFetch 