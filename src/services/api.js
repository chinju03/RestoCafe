import axios from "axios";

export const fetchMenu = async () => {
  return await axios.get(
    "https://zartek-task.vercel.app/api/resto-cafe"
  );
};