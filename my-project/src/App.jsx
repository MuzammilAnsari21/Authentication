import { Navigate, Route, Routes } from 'react-router-dom'
import Login from "@/components/login"
import Signup from "@/components/signup"
import Dashboard from '@/components/dashboard'
import PublicRoute from '@/routes/privateRoutes'
import ProtectedRoute from '@/routes/publicRoutes'


function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fcfbe8] px-4 py-8 text-[#2f4f2f] sm:px-6 lg:px-8">
      <Routes>

        <Route 
              path="/login" 
              element={
                <PublicRoute>
                  <Login/>
                </PublicRoute>
        } />

        <Route path="/signup" element={<Signup />} />

        <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                   <Dashboard />
                </ProtectedRoute>
        } />

        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </main>
  )
}

export default App
