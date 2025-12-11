import { useState, useEffect } from 'react';
import { getPosts, createPost, updatePost, deletePost } from '../../api/api';

export const usePosts = (page) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ title: '', body: '', editId: null });

  useEffect(() => {
    loadPosts();
  }, [page]);

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getPosts(page);
      setPosts(response.data);
    } catch (err) {
      setError('Ошибка загрузки постов');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      const postData = { title: formData.title, body: formData.body };

      if (formData.editId) {
        await updatePost(formData.editId, postData);
        setPosts(posts.map(p => p.id === formData.editId ? { ...p, ...postData } : p));
      } else {
        const response = await createPost(postData);
        setPosts([response.data, ...posts]);
      }

      setFormData({ title: '', body: '', editId: null });
      setError('');
    } catch (err) {
      setError('Ошибка сохранения');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (post) => {
    setFormData({ title: post.title, body: post.body, editId: post.id });
  };

  const handleCancel = () => {
    setFormData({ title: '', body: '', editId: null });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить пост?')) return;

    try {
      setLoading(true);
      await deletePost(id);
      setPosts(posts.filter(p => p.id !== id));
      setError('');
    } catch (err) {
      setError('Ошибка удаления');
    } finally {
      setLoading(false);
    }
  };

  return {
    posts,
    loading,
    error,
    formData,
    setFormData,
    handleSubmit,
    handleEdit,
    handleCancel,
    handleDelete
  };
};
