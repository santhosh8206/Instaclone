import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import App from '../routes/App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import ViewStories from '../Pages/ViewStories.jsx'
import "bootstrap/dist/css/bootstrap.min.css";  // ✅ Global import
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // (optional JS for modals, dropdowns, etc.)
import Profile from '../Pages/Profile.jsx'
import Follwer from '../components/Follwer.jsx'
import Following from '../components/Following.jsx'
import Messages from '../Pages/Messages.jsx'
import Notifications from '../Pages/Notifications.jsx'
import SearchBar from '../Pages/SearchBar.jsx'
import Reels from '../Pages/Reels.jsx'

const Router =createBrowserRouter(
  [
    {
      path:'/',
      element:<App/>
    },
    {
      path:'story/:id/:tot',
      element:<ViewStories/>
    },
    {
      path:'/profile',
      element:<Profile/>
    },
    {
      path:'/follower',
      element:<Follwer/>
    },
    {
      path:'/following',
      element:<Following/>
    },
    {
      path:'/message',
      element:<Messages/>
    },
    {
      path:'/notifications',
      element:<Notifications/>
    },
    {
      path:'/searchBar',
      element:<SearchBar/>
    },
    {
      path:'/reels',
      element:<Reels/>
    }
  ]
)
createRoot(document.getElementById('root')).render(
  <RouterProvider router={Router}/>
)
