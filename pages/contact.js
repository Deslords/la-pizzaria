import Head from 'next/head'
import {useState} from 'react'
import site from '../data/site.json'
import menu from '../data/menu.json'
export default function Contact(){
  const [form, setForm] = useState({name:'',phone:'',address:'',items:[],message:''})
  const [status, setStatus] = useState('')
  function toggleItem(id){
    const exists = form.items.find(it=>it.id===id)
    if(exists){
      setForm({...form, items: form.items.filter(it=>it.id!==id)})
    } else {
      setForm({...form, items:[...form.items, {id, qty:1}]})
    }
  }
  function updateQty(id,qty){
    setForm({...form, items: form.items.map(it=> it.id===id? {...it, qty}: it)})
  }
  function total(){
    return form.items.reduce((sum,it)=>{
      const price = menu.items.find(m=>m.id===it.id).price
      return sum + price*it.qty
    },0)
  }
  async function submit(e){
    e.preventDefault()
    setStatus('Envoi...')
    const res = await fetch('/api/order', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({...form, total: total()})})
    if(res.ok) setStatus('Commande enregistrée (mock)')
    else setStatus('Erreur')
  }
  return (
    <div>
      <Head>
        <title>Contact / Commander - {site.name}</title>
      </Head>
      <main className="container">
        <h1>Commander</h1>
        <form onSubmit={submit} className="order-form">
          <label>Nom<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></label>
          <label>Téléphone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required/></label>
          <label>Adresse<textarea value={form.address} onChange={e=>setForm({...form,address:e.target.value})} required/></label>
          <fieldset>
            <legend>Sélectionnez des pizzas</legend>
            {menu.items.filter(i=>i.category.includes('Pizza')||i.category.includes('Entrées')).map(i=> (
              <div key={i.id} className="menu-item">
                <label>
                  <input type="checkbox" checked={!!form.items.find(it=>it.id===i.id)} onChange={()=>toggleItem(i.id)}/> {i.name} ({i.price} €)
                </label>
                {form.items.find(it=>it.id===i.id) && (
                  <input type="number" value={form.items.find(it=>it.id===i.id).qty} min={1} onChange={e=>updateQty(i.id,Number(e.target.value))}/>
                )}
              </div>
            ))}
          </fieldset>
          <p>Total estimé: {total()} €</p>
          <label>Message<textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label>
          <button type="submit">Envoyer la commande</button>
        </form>
        <p>{status}</p>
      </main>
    </div>
  )
}
