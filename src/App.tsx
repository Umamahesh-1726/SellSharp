import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Solutions } from './components/Solutions';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Features />
        <Solutions />
        <section style={{ backgroundColor: 'var(--color-primary)', color: 'white' }} className="section text-center">
          <div className="container" style={{ maxWidth: '800px' }}>
            <h2 className="h2" style={{ marginBottom: '1.5rem' }}>Transform Your Sales Outreach Today</h2>
            <p className="text-lg" style={{ color: '#E0E7FF', marginBottom: '2.5rem' }}>
              Say goodbye to generic emails and hello to intelligent, personalized messaging that converts.
              Join 10,000+ sales professionals using SellSharp.
            </p>
            <button className="btn" style={{ backgroundColor: 'white', color: 'var(--color-primary)', padding: '1rem 2.5rem', fontSize: '1.125rem' }}>
              Get Started Now
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
