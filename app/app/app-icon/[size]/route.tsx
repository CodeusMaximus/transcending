import { ImageResponse } from "next/og";
export async function GET(_request: Request, {params}: {params: Promise<{size:string}>}) {
 const {size:raw} = await params;
 if(raw !== "192" && raw !== "512") return new Response(null,{status:404});
 const size=Number(raw);
 return new ImageResponse(<div style={{display:"flex",alignItems:"center",justifyContent:"center",width:"100%",height:"100%",background:"#fff7f0"}}>{["#FF5A1F","#FF7A2F","#FF9B58"].map((color,i)=><div key={color} style={{position:"absolute",left:size*(.14+i*.14),top:size*.28,width:size*.44,height:size*.44,border:size*.016+"px solid "+color,borderRadius:"50%"}}/>)}</div>,{width:size,height:size});
}
