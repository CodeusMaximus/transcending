export function GET() {
 return Response.json({
 id: "/app", name: "Transcending Psychiatry", short_name: "Transcending",
 start_url: "/app", scope: "/app", display: "standalone",
 background_color: "#fff7f0", theme_color: "#fff7f0",
 icons: [192,512].map(size=>({src:"/app/app-icon/"+size,sizes:size+"x"+size,type:"image/png",purpose:"any"}))
 }, {headers:{"Content-Type":"application/manifest+json"}});
}
