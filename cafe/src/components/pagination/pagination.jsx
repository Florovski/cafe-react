import React from 'react';

function Pagination({ page, onPageChange }) {
  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      <button 
        onClick={() => onPageChange(page - 1)} 
        disabled={page === 1}
        style={{ padding: '10px 20px', background: '#726c49ff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '10px' }}
      >
        Назад
      </button>
      <span style={{ margin: '0 10px' }}>Страница {page}</span>
      <button 
        onClick={() => onPageChange(page + 1)}
        style={{ padding: '10px 20px', background: '#726c49ff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginLeft: '10px' }}
      >
        Вперед
      </button>
    </div>
  );
}

export default Pagination;
