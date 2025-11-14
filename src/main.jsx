import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import HelloWorld from './projects/HelloWorld/index.jsx'
import SnakeGame from './projects/SnakeGame/index.jsx'
import TicTacToe from './projects/TicTacToe/index.jsx'
import NotFound from './pages/NotFound.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'hello-world', element: <HelloWorld /> },
      { path: 'snake', element: <SnakeGame /> },
      { path: 'tic-tac-toe', element: <TicTacToe /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
