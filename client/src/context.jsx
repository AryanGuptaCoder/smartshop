import React,{createContext,useContext,useEffect,useMemo,useState} from 'react';import api from './api';
const C=createContext(null);
export function AppProvider({children}){
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('ss_user'))}catch{return null}});
 const [cart,setCart]=useState(()=>{try{return JSON.parse(localStorage.getItem('ss_cart'))||[]}catch{return []}});
 const [wishlist,setWishlist]=useState([]);
 useEffect(()=>localStorage.setItem('ss_cart',JSON.stringify(cart)),[cart]);
 useEffect(()=>{if(user){api.get('/wishlist').then(r=>setWishlist(r.data.products)).catch(()=>{});}else setWishlist([])},[user]);
 const login=({token,user})=>{localStorage.setItem('ss_token',token);localStorage.setItem('ss_user',JSON.stringify(user));setUser(user)};
 const logout=()=>{localStorage.removeItem('ss_token');localStorage.removeItem('ss_user');setUser(null)};
 const addToCart=(p)=>setCart(old=>{const found=old.find(i=>i._id===p._id);return found?old.map(i=>i._id===p._id?{...i,quantity:Math.min(i.quantity+1,p.stock||99)}:i):[...old,{...p,quantity:1}]});
 const updateQty=(id,quantity)=>setCart(old=>old.map(i=>i._id===id?{...i,quantity:Math.max(1,Math.min(Number(quantity)||1,i.stock||99))}:i));
 const removeCart=id=>setCart(old=>old.filter(i=>i._id!==id));
 const toggleWish=async p=>{if(!user){window.location.href='/login';return}try{const r=await api.post(`/wishlist/${p._id}`);setWishlist(r.data.products)}catch(e){alert(e.response?.data?.message||'Could not update wishlist')}};
 const value=useMemo(()=>({user,login,logout,cart,setCart,addToCart,updateQty,removeCart,wishlist,toggleWish}),[user,cart,wishlist]);
 return <C.Provider value={value}>{children}</C.Provider>;
}
export const useApp=()=>useContext(C);
