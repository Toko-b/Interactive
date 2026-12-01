import { useEffect, useState } from 'react'
import NavBar from './components/NavBar'

import './App.css'
import CardItem from './components/CardItem';
import CardGrid from './components/CardGrid';
import SearchBar from './components/SearchBar';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState("")
  const url = "https://fakestoreapi.com/products";
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`failed to fetch data`)
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [])

  if (loading) return <div><h1>Please wait while the data is being loaded</h1></div>

  if (error) return <div><h1>Error: {error}. something went wrong</h1></div>

  const categories = ['all', ...new Set(data.map((item) => item.category))];

  const normalQuery = searchQuery.trim().toLowerCase()

  const filteredProducts = data.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = !normalQuery || item.title.toLowerCase().includes(normalQuery);
    return matchesCategory && matchesSearch;
  })


  return (
    <div className='min-h-screen bg-slate-900 text-slate-100 p-6 md-p-10'>
      <header className='p-10'>
        <NavBar category={categories} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
        <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      </header>
      <main className='max-w-6xl mx-auto'>
        {filteredProducts.length === 0 ? (
          <p>No Products found</p>
        ) : <CardGrid>{filteredProducts.map((product) => {
          return (
            <CardItem key={product.id} cardData={product} />
          )
        })}
        </CardGrid>}

      </main>

    </div>
  )
}

export default App;
