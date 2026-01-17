'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { createDocument, getAllDocuments, deleteDocument } from '@/lib/firestore-utils';

interface Document {
  id: string;
  title: string;
  content: string;
  createdAt?: any;
  updatedAt?: any;
}

export function DocumentManager() {
  const { user, loading } = useAuth();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const loadDocuments = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const docs = await getAllDocuments('documents');
      setDocuments(docs as Document[]);
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to load documents');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setError('Please login first');
      return;
    }

    setIsLoading(true);
    try {
      const docId = await createDocument('documents', {
        title,
        content,
        userId: user.uid,
        userEmail: user.email,
      });
      setTitle('');
      setContent('');
      setError('');
      await loadDocuments();
    } catch (err: any) {
      setError(err.message || 'Failed to create document');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteDocument = async (docId: string) => {
    if (!confirm('Are you sure?')) return;
    setIsLoading(true);
    try {
      await deleteDocument('documents', docId);
      await loadDocuments();
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to delete document');
    } finally {
      setIsLoading(false);
    }
  };

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  if (!user) {
    return <div className="p-4 text-red-600">Please login to manage documents</div>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Document Manager</h1>

      {error && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded">{error}</div>
      )}

      <div className="mb-8 p-4 bg-blue-50 rounded-lg">
        <h2 className="text-xl font-bold mb-4">Create New Document</h2>
        <form onSubmit={handleCreateDocument}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              rows={5}
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {isLoading ? 'Creating...' : 'Create Document'}
          </button>
        </form>
      </div>

      <div className="mb-4">
        <button
          onClick={loadDocuments}
          disabled={isLoading}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition disabled:bg-gray-400"
        >
          {isLoading ? 'Loading...' : 'Load Documents'}
        </button>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Your Documents</h2>
        {documents.length === 0 ? (
          <p className="text-gray-600">No documents yet. Create one to get started!</p>
        ) : (
          <div className="grid gap-4">
            {documents.map((doc) => (
              <div key={doc.id} className="p-4 border border-gray-200 rounded-lg bg-white shadow">
                <h3 className="text-lg font-bold mb-2">{doc.title}</h3>
                <p className="text-gray-700 mb-4">{doc.content}</p>
                <button
                  onClick={() => handleDeleteDocument(doc.id)}
                  disabled={isLoading}
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition disabled:bg-gray-400 text-sm"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
