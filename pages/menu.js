import Head from 'next/head'
import {useState} from 'react'
import site from '../data/site.json'
import menuData from '../data/menu.json'
export default function Menu(){
  const [category, setCategory] = useState('All')
  const categories = ['All', ...menuData.categories]
  const items = category === 'All' ? menuData.items : menuData.items.filter(i=>i.category===category)
  return (
    <div>
      <Head>
        <title>Menu - {site.name}</title>
      </Head>
      <main className="container">
        <h1>Menu</h1>
        <div className="filters">
          {categories.map(c=> (
            <button key={c} className={c===category? 'active':''} onClick={()=>setCategory(c)}>{c}</button>
          ))}
        </div>
        <div className="grid">
          {items.map(p=> (
            <div key={p.id} className="card">
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <p className="price">{p.price} €</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
