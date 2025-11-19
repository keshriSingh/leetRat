import { Routes, Route, Navigate } from "react-router";
import Home from './pages/Home'
import Login from './pages/Login';
import Signup from './pages/Signup'
import { checkAuth } from "./slices/authSlice";
import {useDispatch,useSelector} from 'react-redux'
import { useEffect } from "react";
import Question from "./pages/Question";
import CreateProblem from "./pages/CreateProblem";
import AdminPanel from "./pages/AdminPanel";
import EditProblem from "./pages/EditProblem";
import Solution from "./pages/Solution"
import UploadVideo from "./pages/UploadVideo";
import Profile from "./pages/Profile";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import User from "./pages/User";
import EditProfile from "./pages/EditProfile";
import Premium from "./pages/Premium";
import Leaderboard from "./pages/Leaderboard";




function App() {
  const {user,isAuthenticated} = useSelector((state)=>state.auth);
  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(checkAuth());
  },[dispatch])

  return (
    <Routes>
      <Route path="/" element={isAuthenticated? <Home/> : <Navigate to={'/landing'}/>}/>
      <Route path="/landing" element={isAuthenticated? <Navigate to={'/'}/> :<Landing/>}/>
      <Route path="/login" element={isAuthenticated? <Navigate to='/'/> : <Login/>}/>
      <Route path="/signup" element={isAuthenticated? <Navigate to='/'/> :<Signup/> }/>
      <Route path="/admin" element={(isAuthenticated && user?.role==='admin')?<AdminPanel/>:<Navigate to='/'/>}/>
      <Route path="/admin/problem" element={(isAuthenticated && user?.role==='admin')?<Dashboard/>:<Navigate to='/'/>}/>
      <Route path="/profile" element={isAuthenticated? <Profile/> : <Navigate to='/login'/>}/>
      <Route path="/premium" element={isAuthenticated? <Premium/> : <Navigate to='/login'/>}/>
      <Route path="/profile/edit" element={isAuthenticated? <EditProfile/> : <Navigate to={'/landing'}/>}/>
      <Route path="/editproblem/:id" element={(isAuthenticated && user?.role==='admin')?<EditProblem/>:<Navigate to='/'/>}/>
      <Route path="/admin/user" element={(isAuthenticated && user?.role==='admin')?<User/>:<Navigate to='/'/>}/>
      <Route path="/createproblem" element={(isAuthenticated && user?.role==='admin')?<CreateProblem/>:<Navigate to='/'/>}/>
      <Route path="/solution" element={(isAuthenticated && user?.role==='admin')?<Solution/>:<Navigate to='/'/>}/>
      <Route path="/upload/:problemId" element={(isAuthenticated && user?.role==='admin')?<UploadVideo/>:<Navigate to='/'/>}/>
      <Route path="/question/:id" element={isAuthenticated? <Question/> : <Navigate to={'/login'}/>}/>
      <Route path="/leaderboard" element={isAuthenticated? <Leaderboard/> : <Navigate to={'/login'}/>}/>
    </Routes>
  )
}

export default App
