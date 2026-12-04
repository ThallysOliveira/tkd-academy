import webpush from 'npm:web-push@3.6.7'
import { createClient } from 'npm:@supabase/supabase-js@2.49.8'

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
const headers = {'Access-Control-Allow-Origin':'*','Content-Type':'application/json'}
const reply = (value:unknown,status=200)=>new Response(JSON.stringify(value),{headers,status})
const candidate = webpush.generateVAPIDKeys()
function allowed(endpoint:string) {
  const url = new URL(endpoint)
  return url.protocol==='https:' && !url.port && !url.username && !url.password &&
    /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)*notify\.windows\.com)$/.test(url.hostname)
}
Deno.serve(async req=>{
  const read=req.method==='GET'
  const hook=req.headers.get('x-study-hook')
  if(!read && (req.method!=='POST'||!hook))return reply({},403)
  const {data:keys,error}=await db.rpc('study_push_config',{candidate,hook_value:read?null:hook})
  if(error)return reply({},403)
  if(read)return reply({publicKey:keys.publicKey})
  const {notice_id,reply_id}=await req.json()
  let recipient:string|undefined
  let payload:string
  if(reply_id!==undefined){
    const {data:message,error}=await db.from('support_messages').select('id,owner_id').eq('id',reply_id).eq('from_staff',true).maybeSingle()
    if(error)return reply({},503)
    if(!message)return reply({},404)
    recipient=message.owner_id
    payload=JSON.stringify({kind:'support',id:message.id,title:'TKD Academy · Suporte',body:'Você recebeu uma resposta da equipe.'})
  }else{
    const {data:notice,error}=await db.from('app_notices').select('id,title,body').eq('id',notice_id).maybeSingle()
    if(error)return reply({},503)
    if(!notice)return reply({},404)
    payload=JSON.stringify({...notice,body:Array.from(notice.body as string).slice(0,140).join('')})
  }
  let cursor=0, delivered=0, failed=0
  for(;;){
    let query=db.from('study_push_devices').select('id,endpoint,keys').gt('id',cursor).order('id').limit(30)
    if(reply_id!==undefined)query=query.eq('owner_id',recipient!)
    const {data:devices,error}=await query
    if(error)return reply({delivered,failed},503)
    if(!devices.length)break
    await Promise.all(devices.map(async device=>{
      try{
        if(!allowed(device.endpoint))throw new Error('endpoint')
        await webpush.sendNotification(device,payload,{TTL:86400,timeout:8000,vapidDetails:{subject:'https://tkdacademyv2.vercel.app/',publicKey:keys.publicKey,privateKey:keys.privateKey}})
        delivered++
      }catch(e){
        failed++
        if([404,410].includes(e.statusCode))await db.from('study_push_devices').delete().eq('id',device.id)
      }
    }))
    cursor=devices[devices.length-1].id
  }
  return reply({delivered,failed})
})
