import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'
import { Post } from './components/Post'
import { Pagination } from './components/Pagination'

export const App = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [postPerPage, setPostPerPage] = useState(10)



  useEffect(() =>{
      const fetch = async () => {
      setLoading(true)
      const res = await axios.get('https://jsonplaceholder.typicode.com/posts')
      setPosts(res.data)
      setLoading(false)
    }
    fetch()
  }, [])

  const indexOfLastPost = currentPage * postPerPage
  const indexOfFirstPage = indexOfLastPost - postPerPage
  const currentPost = posts.slice(indexOfFirstPage, indexOfLastPost)
  console.log(posts)

  const paginate = pageNumber => setCurrentPage(pageNumber)
  return (
    <div className='container mt-5'>
      <h1 className='text-primary mb-3'>My Blog</h1>
      <Post posts={currentPost} loading={loading}/>
      <Pagination postperpage={postPerPage} totalposts={posts.length} paginate={paginate}/>
    </div>
  )
}
