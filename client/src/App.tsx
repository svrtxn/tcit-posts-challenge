import { useEffect } from 'react'

import { useAppDispatch, useAppSelector } from './app/hooks'
import { fetchPosts } from './features/posts/postsSlice'
import './App.css'

function App() {
  const dispatch = useAppDispatch()
  const { items, status, error } = useAppSelector((state) => state.posts)

  useEffect(() => {
    void dispatch(fetchPosts())
  }, [dispatch])

  return (
    <main className="app">
      <h1 id="posts-heading">Publicaciones</h1>

      {status === 'loading' && <p role="status">Cargando publicaciones...</p>}

      {status === 'failed' && (
        <p role="alert">{error ?? 'No se pudieron cargar los posts'}</p>
      )}

      {status === 'succeeded' && items.length === 0 && (
        <p>No hay publicaciones todavía.</p>
      )}

      {items.length > 0 && (
        <div className="posts-table-wrapper">
          <table aria-labelledby="posts-heading" className="posts-table">
            <thead>
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col">Descripción</th>
              </tr>
            </thead>
            <tbody>
              {items.map((post) => (
                <tr key={post.id}>
                  <td>{post.name}</td>
                  <td>{post.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

export default App
