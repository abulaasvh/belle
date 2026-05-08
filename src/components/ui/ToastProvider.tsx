'use client';

import { Toaster } from 'react-hot-toast';

export default function ToastProvider() {
    return (
        <Toaster
            position="top-right"
            toastOptions={{
                duration: 3000,
                style: {
                    background: '#fff',
                    color: '#1a1a1a',
                    borderRadius: '12px',
                    border: '1px solid #f3f4f6',
                    padding: '12px 16px',
                    fontSize: '14px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                },
                success: {
                    iconTheme: { primary: '#f43f5e', secondary: '#fff' },
                },
                error: {
                    iconTheme: { primary: '#ef4444', secondary: '#fff' },
                },
            }}
        />
    );
}
