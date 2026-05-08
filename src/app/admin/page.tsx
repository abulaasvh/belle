export default function AdminPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center max-w-lg">
                <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                    🔒
                </div>
                <h1 className="text-3xl font-serif font-bold text-gray-900 mb-4">Admin Portal</h1>
                <p className="text-gray-500 mb-8">
                    The full admin portal with charts, product management, and order fulfillment requires the database to be seeded and populated.
                </p>
                <p className="text-sm border border-rose-100 bg-rose-50 text-rose-800 p-4 rounded-lg text-left">
                    <strong>Note:</strong> To access this area in development, you must run <code>npx prisma db seed</code> and login with the admin credentials: <code>admin@belle.com</code> / <code>password123</code>.
                </p>
            </div>
        </div>
    );
}
