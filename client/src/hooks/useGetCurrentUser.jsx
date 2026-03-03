import axios from "axios";
import { useEffect } from "react";
import { serverUrl } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

const useGetCurrentUser = () => {
    const dispatch=useDispatch()

  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/user/me`, {
          withCredentials: true,
        });
        dispatch(setUserData(result.data))
        // console.log("Current User:", result.data);
      } catch (error) {
        console.log("Error fetching user:", error);
      }
    };

    getCurrentUser(); // ✅ IMPORTANT
  }, []);
};

export default useGetCurrentUser;