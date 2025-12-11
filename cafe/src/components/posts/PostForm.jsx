import React from 'react';

function PostForm({ title, body, editId, onTitleChange, onBodyChange, onSubmit, onCancel }) {
  return (
    <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
      <h3>{editId ? 'Редактировать пост' : 'Добавить пост'}</h3>
      <form onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Заголовок"
          value={title}
          onChange={onTitleChange}
          required
          style={{ width: '100%', padding: '10px', marginBottom: '10px', fontSize: '16px' }}
        />
        <textarea
          placeholder="Текст"
          value={body}
          onChange={onBodyChange}
          required
          rows="4"
          style={{ width: '100%', padding: '10px', marginBottom: '10px', fontSize: '16px' }}
        />
        <div>
          <button 
            type="submit" 
            style={{ padding: '10px 20px', background: '#354f3bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '10px' }}
          >
            {editId ? 'Сохранить' : 'Создать'}
          </button>
          {editId && (
            <button 
              type="button" 
              onClick={onCancel}
              style={{ padding: '10px 20px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
            >
              Отмена
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default PostForm;
