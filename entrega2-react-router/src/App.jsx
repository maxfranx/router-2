import { Routes,Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ItemListContainer from "./components/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer";
import NotFound from "./components/NotFound";
import "./App.css";
export default function App(){
 return <><Navbar/><Routes><Route path="/" element={<ItemListContainer/>}/><Route path="/category/:categoryId" element={<ItemListContainer/>}/><Route path="/item/:itemId" element={<ItemDetailContainer/>}/><Route path="*" element={<NotFound/>}/></Routes></>;
}