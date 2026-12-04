import { useEffect, useRef, useState, type FormEvent } from 'react'

import { useAppDispatch, useAppSelector } from './app/hooks'
import { fetchPosts, removePost } from './features/posts/postsSlice'
import { PostForm } from './features/posts/PostForm'
import './App.css'

const currentDate = '3 de diciembre de 2026'
const NEW_POST_DURATION_MS = 5000
const DELETE_SUCCESS_DURATION_MS = 3000

function App() {
  const dispatch = useAppDispatch()
  const {
    items,
    status,
    error,
    deletingIds,
    deleteError,
  } = useAppSelector((state) => state.posts)
  const [newPostIds, setNewPostIds] = useState<string[]>([])
  const [deleteSuccess, setDeleteSuccess] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [appliedSearchTerm, setAppliedSearchTerm] = useState('')
  const newPostTimers = useRef(new Map<string, number>())
  const deleteSuccessTimer = useRef<number | null>(null)
  const normalizedSearchTerm = appliedSearchTerm.toLocaleLowerCase()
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
    const timerId = window.setTimeout(() => {
      setAppliedSearchTerm(searchTerm.trim())
    }, 120)

    return () => window.clearTimeout(timerId)
  }, [searchTerm])

  useEffect(() => {
    const timers = newPostTimers.current

    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId))
      timers.clear()
      if (deleteSuccessTimer.current !== null) {
        window.clearTimeout(deleteSuccessTimer.current)
      }
    }
  }, [])

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setAppliedSearchTerm(searchTerm.trim())
  }

  const handleDelete = async (postId: string) => {
    setDeleteSuccess(false)
    if (deleteSuccessTimer.current !== null) {
      window.clearTimeout(deleteSuccessTimer.current)
    }

    const result = await dispatch(removePost(postId))
    if (removePost.fulfilled.match(result)) {
      if (deleteSuccessTimer.current !== null) {
        window.clearTimeout(deleteSuccessTimer.current)
      }
      setDeleteSuccess(true)
      deleteSuccessTimer.current = window.setTimeout(() => {
        setDeleteSuccess(false)
        deleteSuccessTimer.current = null
      }, DELETE_SUCCESS_DURATION_MS)
    }
  }

  return (
    <div className="app-layout">
      <main className="app">
        <header className="app-header">
          <div className="header-copy">
            <h1 id="posts-heading">TCIT Posts</h1>
          </div>
          <img
            alt="Logo de TCIT Cloud Solutions"
            className="company-logo"
            src="/logo-tcit-cloud-solutions.png"
          />
        </header>

        <form className="posts-filter" onSubmit={handleSearch}>
          <label className="visually-hidden" htmlFor="post-name-filter">
            Buscar posts por nombre
          </label>
          <div className="filter-field">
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
              placeholder="Filtrar por nombre..."
              type="search"
              value={searchTerm}
            />
          </div>
          <button type="submit">Buscar</button>
        </form>

        {status === 'loading' && <p role="status">Cargando posts...</p>}

        {status === 'failed' && (
          <div className="posts-load-error" role="alert">
            <span>{error ?? 'No se pudieron cargar los posts'}</span>
            <button
              onClick={() => void dispatch(fetchPosts())}
              type="button"
            >
              Reintentar
            </button>
          </div>
        )}

        {status === 'succeeded' && items.length === 0 && (
          <p>No hay posts todavía.</p>
        )}

        {status === 'succeeded' &&
          items.length > 0 &&
          filteredPosts.length === 0 && (
            <p role="status">No se encontraron posts con ese nombre.</p>
          )}

        {deleteError && <p role="alert">{deleteError}</p>}
        {deleteSuccess && (
          <p className="delete-success-message" role="status">
            Post eliminado correctamente.
          </p>
        )}

        {filteredPosts.length > 0 && (
          <div className="posts-table-wrapper">
            <table aria-labelledby="posts-heading" className="posts-table">
              <thead>
                <tr>
                  <th scope="col">Nombre</th>
                  <th scope="col">Descripción</th>
                  <th scope="col">Acción</th>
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
                    <td className="post-action-cell">
                      <button
                        aria-label={`Eliminar ${post.name}`}
                        className="delete-button"
                        disabled={deletingIds.includes(post.id)}
                        onClick={() => handleDelete(post.id)}
                        type="button"
                      >
                        <svg
                          aria-hidden="true"
                          fill="none"
                          focusable="false"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.8"
                          viewBox="0 0 24 24"
                        >
                          <path d="M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3" />
                        </svg>
                        {deletingIds.includes(post.id)
                          ? 'Eliminando...'
                          : 'Eliminar'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <PostForm onCreated={markPostAsNew} />
      </main>

      <footer className="app-footer">
        <p className="footer-credit">
          Desarrollado por Steffi Ryser - {currentDate}
        </p>
      </footer>
    </div>
  )
}

export default App
