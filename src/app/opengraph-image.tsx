import { ImageResponse } from "next/og";
export const alt = "Rockstar Vending. Touchscreen vending machines and equipment.";
export const size = { width:1200, height:630 };
export const contentType = "image/png";
export default function Image() { return new ImageResponse(<div style={{background:"#090a0b",color:"#f6f4ee",width:"100%",height:"100%",display:"flex",flexDirection:"column",padding:"65px 80px",justifyContent:"space-between",fontFamily:"sans-serif"}}><div style={{display:"flex",fontSize:28,letterSpacing:3,color:"#f2bf44"}}>ROCKSTAR VENDING</div><div style={{display:"flex",flexDirection:"column",fontSize:80,lineHeight:1.1,letterSpacing:-4}}><span>Your next machine.</span><span style={{color:"#f2bf44"}}>Your Rockstar setup.</span></div><div style={{display:"flex",fontSize:24,color:"#bcb9ad"}}>Touchscreen vending machines &amp; equipment</div></div>,size); }
