import { useState,useEffect} from "react";
import "./App.css";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  const [count, setCount] = useState(5);

 useEffect(() => {
    console.log("Updated count:", count);
  }, [count]); // runs every time `count` changes

  // let newNum = 8;
  // setCount(newNum);

  function addElement() {
    if (count < 10) {
      setCount(count + 1);
    } else {
      toast.warning("😭", {
        position: "top-right",
        autoClose: 2000,
        className: "bg-yellow-100 text-yellow-800 font-semibold rounded-md shadow",
        bodyClassName: "text-sm",
      });
    }
  }

  function removeElement() {
    if (count > 0) {
      setCount(count - 1);
    } else {
      toast.info("😁", {
        position: "top-left",
        autoClose: 2000,
        className: "bg-green-700 text-white font-semibold rounded-md shadow",
        bodyClassName: "text-sm",
      });
    }
  }

  return (
    <>
        <ToastContainer/>
      <h1 className="text-2xl font-bold mb-4">Number Of Slap: {count}</h1>
      <div className="space-x-4">
        <button
          onClick={addElement}
          className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
        >
          Add
        </button>
        <button
          onClick={removeElement}
          className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
        >
          Remove
        </button>
      </div>

    </>
  );
}
