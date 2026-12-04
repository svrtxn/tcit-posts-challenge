import { useState, type FormEvent } from 'react';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { submitPost } from './postsSlice';

interface PostFormProps {
  onCreated: (postId: string) => void;
}

export const PostForm = ({ onCreated }: PostFormProps) => {
  const dispatch = useAppDispatch();
  const { createStatus, createError } = useAppSelector((state) => state.posts);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const input = {
      name: name.trim(),
      description: description.trim(),
    };

    if (!input.name || !input.description) {
      setValidationError('Ingresa un nombre y una descripción.');
      return;
    }

    setValidationError('');

    const result = await dispatch(submitPost(input));

    if (submitPost.fulfilled.match(result)) {
      setName('');
      setDescription('');
      onCreated(result.payload.id);
    }
  };

  return (
    <section aria-labelledby="create-post-heading" className="post-form-section">
      <h2 id="create-post-heading">
        <svg
          aria-hidden="true"
          className="heading-icon"
          fill="none"
          focusable="false"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
        Crear POST
      </h2>
      <form className="post-form" onSubmit={handleSubmit}>
        <div className="post-form-field">
          <label className="visually-hidden" htmlFor="post-name">
            Nombre
          </label>
          <input
            id="post-name"
            maxLength={100}
            name="name"
            onChange={(event) => setName(event.target.value)}
            placeholder="Nombre"
            required
            value={name}
          />
        </div>

        <div className="post-form-field">
          <label className="visually-hidden" htmlFor="post-description">
            Descripción
          </label>
          <textarea
            id="post-description"
            name="description"
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Descripción"
            required
            value={description}
          />
        </div>

        {validationError && <p role="alert">{validationError}</p>}
        {createStatus === 'failed' && createError && (
          <p role="alert">{createError}</p>
        )}
        <button disabled={createStatus === 'loading'} type="submit">
          {createStatus === 'loading' ? 'Creando...' : 'Crear'}
        </button>
      </form>
    </section>
  );
};
