import Head from 'next/head'
import Link from 'next/link'
import site from '../data/site.json'
import menu from '../data/menu.json'
export default function Home(){
  const featured = menu.items.slice(0,3)
  return (
    <div>
      <Head>
        <title>{site.name} - {site.tagline}</title>
        <meta name="description" content="Site officiel de La Pizzaria" />
      </Head>
      <header className="hero" style={{background: site.colors.bg}}>
        <div className="container">
          <h1 style={{color: site.colors.primary}}>{site.name}</h1>
          <p>{site.tagline}</p>
          <Link href="/menu"><a className="btn">Commander</a></Link>
        </div>
      </header>
      <main className="container">
        <section>
          <h2>Nos Pizzas en vedette</h2>
          <div className="grid">
            {featured.map(p=> (
              <div key={p.id} className="card">
                <img src={p.image} alt={p.name} />
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <p className="price">{p.price} €</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2>A propos</h2>
          <p>Bienvenue chez {site.name} — nous faisons des pizzas fraîches et savoureuses.</p>
          <Link href="/about"><a>En savoir plus</a></Link>
        </section>
      </main>
      <footer className="footer" style={{background: site.colors.primary}}>
        <div className="container">
          <p>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </footer>
    </div>
  )
}
