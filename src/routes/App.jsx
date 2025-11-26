
import Feed from '../Pages/Feed'
import '../index.css'
import Sidebar from '../components/Sidebar'
import Suggestions from '../Pages/Suggestions'
import "bootstrap/dist/css/bootstrap.min.css";  // ✅ Global import
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // (optional JS for modals, dropdowns, etc.)
function App() {
  return(
    <div className='d-flex vh-100'>
      <div className='w-20 '><Sidebar/></div>
      <div className='w-50'><Feed/></div>
      <div className='w-30'><Suggestions/></div>
    </div>
  )
}

export default App
