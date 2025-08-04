import { useEffect, useState } from "react";
import publicRoutes from "./router/routes/publicRoutes";
import { Route, Router, Routes } from "react-router-dom";
import { getRoutes } from "./router/routes";
import { useDispatch, useSelector } from 'react-redux';
import { get_user_info } from "./store/Reducers/authReducer";

function App() {

  const dispatch = useDispatch()
  const { token } = useSelector(state => state.auth)

  const [allRoutes, setAllRoutes] = useState([...publicRoutes])

  useEffect(()=> {
    const routes = getRoutes()
    setAllRoutes([...allRoutes,routes])
  },[])

  useEffect(() => {
    if (token) {
      dispatch(get_user_info())
    }
  }, [token])

  return (
      <Routes>
        {allRoutes.map((route, i) => (
          <Route key={i} path={route.path} element={route.element}>
            {route.children && route.children.map((child, j) => (
              <Route key={j} path={child.path} element={child.element} />
            ))}
          </Route>
        ))}
      </Routes>
  );
}

export default App;
