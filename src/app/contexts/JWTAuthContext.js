import { createContext, useEffect, useReducer, useState } from "react";
import axios from "axios.js";
import { MatxLoading } from "app/components";
import { useNavigate } from "react-router-dom";

import WrongCredentials from "./WrongCredentials";

const initialState = {
  user: null,
  isInitialised: false,
  isAuthenticated: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "INIT": {
      const { isAuthenticated, user } = action.payload;
      return { ...state, isAuthenticated, isInitialised: true, user };
    }

    case "LOGIN": {
      const { user } = action.payload;
      return { ...state, isAuthenticated: true, user };
    }

    case "WRONG": {
      const { user } = action.payload;
      return { ...state, isAuthenticated: false, user };
    }

    case "LOGOUT": {
      return { ...state, isAuthenticated: false, user: null };
    }

    case "REGISTER": {
      const { user } = action.payload;
      return { ...state, isAuthenticated: true, user };
    }

    default:
      return state;
  }
};

const AuthContext = createContext({
  ...initialState,
  method: "JWT",
  login: () => {},
  logout: () => {},
  register: () => {},
});

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate();
  const [login_error, setLoginError] = useState(false);
  const [login_status, setLoginStatus] = useState();
  // const[onOpen,setOnOpen]=useState(false);

  const pull_data = (data) => {
    setLoginError(data);
  };
  const login = async (username, password, captchaToken) => {
    try {
      const response = await axios.post("/login/", { username, password, captchaToken });
  
      if (response.status === 200) {
        const user = response.data.user;
        const token = response.data.token;
  
        setLoginError(false);
        localStorage.setItem("sessionData", JSON.stringify(user));
        localStorage.setItem("token", JSON.stringify(token));
       
        dispatch({ type: "LOGIN", payload: { user } });
  
        const role = user?.role?.name;
        console.log("Logged in role:", role);
        localStorage.setItem(
          "closeDetailDialog",
          role === "ROLE_SUPER_ADMIN" ? "true" : "false"
        );
       
  
        if (role === "ROLE_OEM") {
          navigate("/OEMIncidentDashboard");
        } else {
          navigate("/IncidentDashboard");
        }
      }
    } catch (error) {
      console.log("Login error- ", error);
  
      if (error.message === "Bad credentials") {
        setLoginStatus("Invalid Login Credentials!");
        setLoginError(true);
        localStorage.setItem("sessionData", null);
        dispatch({ type: "LOGOUT", payload: null });
        navigate("/");
      }
    }
  };
  

  const logout = () => {
    localStorage.clear();
    dispatch({ type: "LOGOUT" });
    sessionStorage.removeItem("shownSuperAdminDialog");
  };

  useEffect(() => {
    const sessionData = JSON.parse(localStorage.getItem("sessionData"));
    dispatch({
      type: "INIT",
      payload: { isAuthenticated: true, user: sessionData },
    });
  }, []);

  // SHOW LOADER
  if (!state.isInitialised) return <MatxLoading />;

  return (
    <>
      <WrongCredentials
        state={login_error}
        status={login_status}
        func={pull_data}
      />
      <AuthContext.Provider value={{ ...state, method: "JWT", login, logout }}>
        {children}
      </AuthContext.Provider>
    </>
  );
};

export default AuthContext;
