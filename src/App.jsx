import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import { Footer } from './components/footer/Footer'
import { Header } from './components/header/Header'
import { Layout } from './components/layout/Layout'
import { Modal } from './components/modal/Modal'
import { Blog } from './pages/Blog'
import { BlogPost } from './pages/BlogPost'

function Main() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Layout>
      <button onClick={() => setIsModalOpen(prev => !prev)} className='button-form'>
        Связаться со мной
      </button>
      {isModalOpen && <Modal handleClick={() => setIsModalOpen(prev => !prev)}/>}      
    </Layout>
  )
}

function App() {
  return (
    <>
      <Header /> 
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
      </Routes>  
      <Footer />
    </>
  )
}

export default App
