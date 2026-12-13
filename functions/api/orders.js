const allowedPackages = {'One Short — $15':15,'Creator Pack — $45':45,'Weekly Content — $85':85,'Custom project':null};
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}})}
export async function onRequestPost({request,env}){
 if(!env.DB)return json({ok:false,error:'Order service is not configured yet.'},503);
 const origin=request.headers.get('Origin');
 if(!origin||origin!==new URL(request.url).origin)return json({ok:false,error:'Request origin rejected.'},403);
 if(Number(request.headers.get('Content-Length')||0)>12000)return json({ok:false,error:'Request too large.'},413);
 let body;try{const raw=await request.text();if(new TextEncoder().encode(raw).length>12000)throw new Error();body=JSON.parse(raw);if(!body||typeof body!=='object'||Array.isArray(body))throw new Error()}catch{return json({ok:false,error:'Invalid request.'},400)}
 if(typeof body.website==='string'&&body.website.trim())return json({ok:true,received:true},202);
 const name=String(body.name||'').trim().slice(0,80),email=String(body.email||'').trim().toLowerCase().slice(0,120),pkg=String(body.package||'').trim(),platform=String(body.platform||'').trim().slice(0,60),footage=String(body.footage||'').trim().slice(0,500),details=String(body.details||'').trim().slice(0,1500);
 if(name.length*2||!/^\S+@\S+\.\S+$/.test(email)||!Object.prototype.hasOwnProperty.call(allowedPackages,pkg))return json({ok:false,error:'Check your name, email and package.'},422);
 if(footage){try{const u=new URL(footage);if(u.protocol!=='https:'||!u.hostname||u.username||u.password)throw new Error()}catch{return json({ok:false,error:'Use a valid HTTPS footage link.'},422)}}
 const id='SFL-'+crypto.randomUUID().replace(/-/g,'').slice(0,16).toUpperCase();
 try{await env.DB.prepare("INSERT INTO orders (id,created_at,customer_name,customer_email,package_name,amount_usd,platform,footage_url,project_details,status) VALUES (?,?,?,?,?,?,?,?,?,'new')").bind(id,new Date().toISOString(),name,email,pkg,allowedPackages[pkg],platform,footage||null,details||null).run()}catch{return json({ok:false,error:'Could not save request.'},500)}
 return json({ok:true,orderId:id,message:'Your request has been received.'},201)
}
export async function onRequestGet(){return json({ok:false,error:'Method not allowed.'},405)}
