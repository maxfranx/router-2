import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import ItemList from "./ItemList";
export default function ItemListContainer() {
 const [items,setItems]=useState([]);
 const {categoryId}=useParams();
 useEffect(()=>{
   new Promise(r=>setTimeout(()=>r(categoryId?products.filter(p=>p.category===categoryId):products),1000))
   .then(setItems);
 },[categoryId]);
 return <><h1>Catálogo de Productos</h1><ItemList products={items}/></>;
}