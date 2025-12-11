import React from 'react';

function PostItem({ post, onEdit, onDelete }) {
  return (
    <div style={{ background: 'white', padding: '20px', marginBottom: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <div>
        <button 
          onClick={() => onEdit(post)}
          style={{ padding: '8px 16px', background: '#474d55ff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '10px' }}
        >
          Редактировать
        </button>
        <button 
          onClick={() => onDelete(post.id)}
          style={{ padding: '8px 16px', background: '#aa3944ff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          Удалить
        </button>
      </div>
    </div>
  );
}

export default PostItem;
