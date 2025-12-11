import React, { useState } from 'react';
import PostForm from '../posts/PostForm';
import PostItem from '../posts/PostItem';
import Pagination from '../pagination/pagination';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../hooks/usePosts';

function About() {
  const [page, setPage] = useState(1);
  const { user, isAdmin, logout } = useAuth();
  const {
    posts,
    loading,
    error,
    formData,
    setFormData,
    handleSubmit,
    handleEdit,
    handleCancel,
    handleDelete
  } = usePosts(page);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ margin: 0, marginLeft: 320 }}>О нас</h1>
          <p style={{ margin: '5px 0 0 0', color: '#666' }}>Управление постами нашего кафе</p>
        </div>
        
        {user && (
          <div style={{ textAlign: 'right' }}>
            <button 
              onClick={logout}
              style={{ 
                padding: '8px 16px', 
                background: '#390006ff', 
                color: 'white', 
                border: 'none', 
                borderRadius: '5px', 
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Выйти
            </button>
          </div>
        )}
      </div>

      {isAdmin() && (
        <PostForm
          title={formData.title}
          body={formData.body}
          editId={formData.editId}
          onTitleChange={(e) => setFormData({ ...formData, title: e.target.value })}
          onBodyChange={(e) => setFormData({ ...formData, body: e.target.value })}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      {error && (
        <div style={{ background: '#f8d7da', color: '#721c24', padding: '15px', borderRadius: '5px', marginBottom: '20px' }}>
          {error}
        </div>
      )}

      {loading && <p style={{ textAlign: 'center' }}>Загрузка...</p>}

      <div>
        {posts.map(post => (
          <div key={post.id}>
            {isAdmin() ? (
              <PostItem
                post={post}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ) : (
              <div style={{ background: 'white', padding: '20px', marginBottom: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <Pagination page={page} onPageChange={setPage} />
    </div>
  );
}

export default About;
