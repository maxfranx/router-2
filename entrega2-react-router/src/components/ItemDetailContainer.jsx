import { useEffect,useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import ItemDetail from "./ItemDetail";
export default function ItemDetailContainer(){
 const [product,setProduct]=useState(null);
 const {itemId}=useParams();
 useEffect(()=>{
  new Promise(r=>setTimeout(()=>r(products.find(p=>p.id===Number(itemId))),1000)).then(setProduct);
 },[itemId]);
 return product ? <ItemDetail product={product}/> : <h2>Cargando...</h2>;
}