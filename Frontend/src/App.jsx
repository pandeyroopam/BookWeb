import Home from './pages/Home'
import Login from './pages/Login'
import BookForm from './pages/BookForm';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
       path: "/bookForm",
      element: <BookForm />,
    },
    {
       path: "/login",
      element: <Login />,
    },
  ])

  return <RouterProvider router={router} />
}

export default App
