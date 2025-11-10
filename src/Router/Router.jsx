import { createBrowserRouter } from 'react-router-dom';
import Mainlayout from '../Layout/Mainlayout';
import Home from '../Pages/Home/Home';
import AddCrop from '../Pages/AddCrop/AddCrop';
import Login from '../Pages/Auth/Login';
import Register from '../Pages/Auth/Register';
import CropDetails from '../Pages/CropDetails/CropDetails';
import MyInterests from '../Pages/MyInterests/MyInterests';
import Myposts from '../Pages/MyPosts/Myposts';
import AllCrops from '../Pages/AllCrops/AllCrops';
import UpdateProfile from '../Pages/Profile/UpdateProfile';



const router = createBrowserRouter([
  {
    path: '/',
    element: <Mainlayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'addcrop', element: <AddCrop /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'cropdetails/:id', element: <CropDetails /> },
      { path: 'myinterests', element: <MyInterests /> },
      { path: 'myposts', element: <Myposts /> },
      { path: 'allcrops', element: <AllCrops /> },
       { path: 'updateprofile', element: <UpdateProfile/> },
      
      
    ],
  },
]);

export default router;


