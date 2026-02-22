import Head from 'next/head'
import site from '../data/site.json'
export default function About(){
  return (
    <div>
      <Head>
        <title>À propos - {site.name}</title>
      </Head>
      <main className="container">
        <h1>À propos</h1>
        <p>La Pizzaria est une pizzeria familiale fondée pour partager l'amour de la bonne cuisine.</p>
      </main>
    </div>
  )
}
