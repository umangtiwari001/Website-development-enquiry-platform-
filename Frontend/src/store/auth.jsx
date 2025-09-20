import { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  //services
  const[services,setServices]=useState([])
  const authorizationToken=`Bearer ${token}`;

  const storeTokenInLS = (serverToken) => {
    localStorage.setItem("token", serverToken);
    setToken(serverToken);
  };

  const isLoggedIn = !!token;
  console.log("isLoggedIn", isLoggedIn);

  const LogoutUser = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
  };

  const userAuthentication = async () => {
    if (!token) return; // if no token, skip

    try {
      const response = await fetch("http://localhost:5000/api/auth/user", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: authorizationToken,
        },
      });

      if (response.status === 401) {
        console.warn("Token invalid or expired");
        LogoutUser();
        return;
      }

      if (response.ok) {
        const data = await response.json();
        console.log("user data", data.userData);
        setUser(data.userData);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };



//to fech the servicess

const getServices=async()=>{
  try{
  const response=await fetch("http://localhost:5000/api/data/services",{
    method:"GET",
  });
  if(response.ok){
    const data=await response.json();
    console.log(data);
    setServices(data.data)
  }
  }catch(error){
    console.log(`servises frontend error: ${error}`)
  }

}
  useEffect(() => {
    getServices();
    userAuthentication();
  }, [token]);

  return (
    <AuthContext.Provider value={{ isLoggedIn, storeTokenInLS, LogoutUser, user,services,authorizationToken}}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const authContextValue = useContext(AuthContext);
  if (!authContextValue) {
    throw new Error("useAuth used outside of the Provider");
  }
  return authContextValue;
};
