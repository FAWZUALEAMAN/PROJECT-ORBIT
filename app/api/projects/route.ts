// Server-side gateway for the existing ProjectOrbit catalogue.
// Service authentication is only sent to the configured private backend.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const noStore = {"Cache-Control":"no-store","Content-Type":"application/json"};
const backendOrigin = "https://projectorbit-catalogue.upbeatbeak512.chatgpt.site";
async function forward(request: Request) {
 const incoming = new URL(request.url);
 const isAdmin = incoming.searchParams.get("admin") === "1" || request.method !== "GET";
 const token = process.env.PROJECTORBIT_BACKEND_TOKEN?.trim();
 if (!token) {
   console.error("[ProjectOrbit] Missing PROJECTORBIT_BACKEND_TOKEN.");
   return Response.json({
     error: isAdmin
       ? "Admin backend is not connected. Configure PROJECTORBIT_BACKEND_TOKEN in Vercel Production environment variables and redeploy."
       : "The project catalogue is temporarily unavailable.",
     code: "BACKEND_NOT_CONFIGURED"
   }, {status:503,headers:noStore});
 }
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
   if(!response.headers.get("content-type")?.includes("application/json")) {
     console.error("[ProjectOrbit] Unexpected backend response:", response.status);
     return Response.json({
       error: isAdmin
         ? "The catalogue service connection failed. Verify the backend service credential and redeploy."
         : "The project catalogue is temporarily unavailable.",
       code: "BACKEND_CONNECTION_FAILED"
     }, {status:502,headers:noStore});
   }
   const data = await response.json();
   return Response.json(data,{status:response.status,headers:noStore});
 } catch {
   console.error("[ProjectOrbit] Backend request failed.");
   return Response.json({error:"Catalogue backend is temporarily unavailable.",code:"BACKEND_UNAVAILABLE"},{status:502,headers:noStore});
 }
}
export const GET=forward, POST=forward, PUT=forward, PATCH=forward, DELETE=forward;
