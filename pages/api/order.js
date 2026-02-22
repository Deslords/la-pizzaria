import fs from 'fs'
import path from 'path'
export default function handler(req,res){
  if(req.method !== 'POST') return res.status(405).end()
  const data = req.body
  const file = path.resolve('./orders.json')
  let list = []
  try{ list = JSON.parse(fs.readFileSync(file)) } catch(e){}
  list.push({...data, id: Date.now()})
  fs.writeFileSync(file, JSON.stringify(list,null,2))
  res.status(200).json({ok:true})
}
