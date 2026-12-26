// Server-side gateway for the existing ProjectOrbit catalogue.
// Service authentication is only sent to the configured private backend.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const noStore = {"Cache-Control":"no-store","Content-Type":"application/json"};
const backendOrigin = "https://projectorbit-catalogue.upbeatbeak512.chatgpt.site";
async function forward(request: Request) {
 const token = process.env.PROJECTORBIT_BACKEND_TOKEN;
 if (!token) return Response.json({error:"Catalogue backend is not configured."},{status:503,headers:noStore});
 const incoming = new URL(request.url);
 const target = new URL("/api/projects",backendOrigin);
 for (const key of ["id","admin","samples"]) {
   const value = incoming.searchParams.get(key);
   if(value!==null) target.searchParams.set(key,value);
 }
 const headers = new Headers({"OAI-Sites-Authorization":"Bearer "+token,"Content-Type":"application/json","Accept":"application/json"});
 const adminKey = request.headers.get("x-admin-key");
 if(adminKey) headers.set("x-admin-key",adminKey);
 try {
   const body = ["POST","PUT","PATCH"].includes(request.method) ? await request.text() : undefined;
   if (body && body.length > 16000) return Response.json({error:"Request is too large."},{status:413,headers:noStore});
   const response=await fetch(target,{method:request.method,headers,body,cache:"no-store",redirect:"error",signal:AbortSignal.timeout(20000)});
   if(!response.headers.get("content-type")?.includes("application/json")) throw new Error("Invalid backend response");
   const data = await response.json();
   return Response.json(data,{status:response.status,headers:noStore});
 } catch {
   return Response.json({error:"Catalogue backend is temporarily unavailable."},{status:502,headers:noStore});
 }
}
export const GET=forward, POST=forward, PUT=forward, PATCH=forward, DELETE=forward;
