import { useEffect, useRef, useState } from 'react'

import { useAppDispatch, useAppSelector } from './app/hooks'
import { fetchPosts } from './features/posts/postsSlice'
import { PostForm } from './features/posts/PostForm'
import './App.css'

const currentDate = '3 de diciembre de 2026'
const NEW_POST_DURATION_MS = 5000

function App() {
  const dispatch = useAppDispatch()
  const { items, status, error } = useAppSelector((state) => state.posts)
  const [newPostIds, setNewPostIds] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const newPostTimers = useRef(new Map<string, number>())
  const normalizedSearchTerm = searchTerm.trim().toLocaleLowerCase()
  const filteredPosts = items.filter((post) =>
    post.name.toLocaleLowerCase().includes(normalizedSearchTerm),
  )

  const markPostAsNew = (postId: string) => {
    const previousTimer = newPostTimers.current.get(postId)
    if (previousTimer !== undefined) {
      window.clearTimeout(previousTimer)
    }

    setNewPostIds((currentIds) =>
      currentIds.includes(postId) ? currentIds : [...currentIds, postId],
    )

    const timerId = window.setTimeout(() => {
      setNewPostIds((currentIds) =>
        currentIds.filter((currentId) => currentId !== postId),
      )
      newPostTimers.current.delete(postId)
    }, NEW_POST_DURATION_MS)

    newPostTimers.current.set(postId, timerId)
  }

  useEffect(() => {
    void dispatch(fetchPosts())
  }, [dispatch])

  useEffect(() => {
    const timers = newPostTimers.current

    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId))
      timers.clear()
    }
  }, [])

  return (
    <div className="app-layout">
      <main className="app">
        <header className="app-header">
          <img
            alt="Logo de TCIT Cloud Solutions"
            className="company-logo"
            src="/logo-tcit-cloud-solutions.png"
          />
          <h1 id="posts-heading">TCITI POSTS</h1>
        </header>

        <div className="posts-filter">
          <label className="visually-hidden" htmlFor="post-name-filter">
            Buscar posts por nombre
          </label>
          <svg
            aria-hidden="true"
            className="posts-filter-icon"
            fill="none"
            focusable="false"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <input
            id="post-name-filter"
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Buscar por nombre"
            type="search"
            value={searchTerm}
          />
        </div>

        {status === 'loading' && <p role="status">Cargando posts...</p>}

        {status === 'failed' && (
          <p role="alert">{error ?? 'No se pudieron cargar los posts'}</p>
        )}

        {status === 'succeeded' && items.length === 0 && (
          <p>No hay posts todavía.</p>
        )}

        {status === 'succeeded' &&
          items.length > 0 &&
          filteredPosts.length === 0 && (
            <p role="status">No se encontraron posts con ese nombre.</p>
          )}

        {filteredPosts.length > 0 && (
          <div className="posts-table-wrapper">
            <table aria-labelledby="posts-heading" className="posts-table">
              <thead>
                <tr>
                  <th scope="col">Nombre</th>
                  <th scope="col">Descripción</th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.map((post) => (
                  <tr key={post.id}>
                    <td>
                      {post.name}
                      {newPostIds.includes(post.id) && (
                        <span className="new-post-badge">Nuevo</span>
                      )}
                    </td>
                    <td>{post.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <PostForm onCreated={markPostAsNew} />
      </main>

      <footer className="app-footer">
        <p>Desarrollado por Steffi Ryser - {currentDate}</p>
      </footer>
    </div>
  )
}

export default App
