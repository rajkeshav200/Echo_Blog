import { useState, useEffect } from 'react'
import './App.css'
import authservice from './setappwrite/authUser';
import { login } from './store/authslice';
import { logout } from './store/authslice';
import { useDispatch } from 'react-redux';
import { Footer, Header } from './components';
import { Outlet } from 'react-router-dom';

function App() {
  // const [count, setCount] = useState(0)
  // console.log(import.meta.env.VITE_APPWRITE_COLLECTION_ID);
  // console.log(import.meta.env.VITE_APPWRITE_BUCKET_ID);

  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authservice.getCurrentUser().then((user) => {
      if (user) {
        dispatch(login(user))
      } else {
        dispatch(logout());
      }
    })
      .finally(() => setLoading(false))
  }, [])

  //   return loading?(
  //      <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
  //       <div className='w-full block'>
  //         <Header />
  //         <main>
  //         TODO:  <Outlet />
  //         </main>
  //         <Footer />
  //       </div>
  //     </div>
  //   ) : null
  // }

  return loading ? (
    <p className="text-center mt-10">Loading...</p>
  ) : (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className='w-full block'>
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}


export default App
