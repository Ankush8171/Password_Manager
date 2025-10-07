import React, { useEffect } from "react";
import { useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from 'uuid';

import "react-toastify/dist/ReactToastify.css";

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [Form, setForm] = useState({ site: "", username: "", password: "" });
  const [password, setPassword] = useState([]);

  useEffect(() => {
    let passwords = localStorage.getItem("password");
    if (passwords) {
      setPassword(JSON.parse(passwords));
    }
  }, []);

  const copyText = (text) => {
    toast('Copied to clipboard!', {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "dark",
    
});
    
    navigator.clipboard.writeText(text);
};

  const showPassword = () => {
    passwordRef.current.type = "text";

    if (ref.current.src.includes("./close_eye.svg")) {
      ref.current.src = "./eye.gif";
      passwordRef.current.type = "text";
    } else {
      ref.current.src = "./eye.gif";
      passwordRef.current.type = "password";
    }
  };

  const savePassword = () => {
    
    setPassword([...password, {...Form,id:uuidv4()}]);
    localStorage.setItem("password", JSON.stringify([...password, {...Form,id:uuidv4()}]));
    console.log([...password, Form]);
    setForm({site:"",username:"",password:""})
  };

  const DeletePassword = (id) => {
    console.log("Deleting password with id",id)
    let c =confirm("Do you really want to delete this password");
    if(c){
      setPassword(password.filter(item=>item.id !==id));
      localStorage.setItem("password", JSON.stringify([password.filter(item=>item.id!==id)]));
      // localStorage.setItem("password", JSON.stringify([...password, {...Form,id:uuidv4()}]));
    toast(' password Deleted!', {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "dark",
    
});

    }    
  };

  const EditPassword = (id) => {
    
    console.log("Editing password with id",id)
    setForm(password.filter(i=>i.id===id)[0])
    setPassword(password.filter(item=>item.id===id));
    
  };

  const handleChange = (e) => {
    setForm({ ...Form, [e.target.name]: e.target.value });
  };

  return (
    <>
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
     // transition={Bounce}
     /> 

      <div className="absolute top-0 z-[-2] h-screen w-screen rotate-180 transform bg-white bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]"></div>

      <div className="mx-auto  max-w-4xl">
        <h1 className="text-4xl text font-bold text-center mt-5">
          <span className="text-green-700"> &lt;</span>
          <span>Pass</span>
          <span className="text-green-700">OP/&gt;</span>
        </h1>
        <p className="text-green-700 text-lg text-center">
          {" "}
          your own Password Manager
        </p>

        <div className=" flex flex-col p-4 text-black gap-8 items-center">
          <input
            onChange={handleChange}
            placeholder="Enter your URL"
            className="rounded-full border border-green-500 w-full p-4 py-1"
            type="text"
            name="site"
            id=""
            value={Form.site}
          />

          <div className="flex w-full justify-between gap-8">
            <input
              ref={passwordRef}
              onChange={handleChange}
              placeholder="Enter Username"
              className="rounded-full border border-green-500 w-full p-4 py-1"
              type="text"
              name="username"
              id=""
              value={Form.username}
            />

            <div className="relative">
              <input
                onChange={handleChange}
                placeholder="Enter Password"
                className="rounded-full border border-green-500 w-full p-4 py-1"
                type="password"
                name="password"
                id=""
                value={Form.password}
              />

              <span
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                onClick={showPassword}
              >
                <img
                  ref={ref}
                  className="w-5 h-5"
                  src="./close_eye.svg"
                  alt="eye"
                />
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className=" border-1 gap-2 flex justify-center items-center bg-green-500 rounded-full px-4 py-2 w-fit hover:bg-green-400 cursor:pointer"
          >
            <lord-icon
              src="https://cdn.lordicon.com/jgnvfzqg.json"
              trigger="hover"
            ></lord-icon>
            Save password
          </button>
        </div>

        <div className="passowords">
          <h2 className="font-bold text-2xl py-4"> Your Passwords</h2>
          {password.length == 0 && <div> No passwords to Show</div>}
          {password.length != 0 && (
            <table className="table-auto w-full rounded-md overflow-hidden">
              <thead className="bg-green-800 text-white text-center">
                <tr>
                  <th className="py-2">Website</th>
                  <th className="py-2">Username</th>
                  <th className="py-2">Password</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>

              <tbody className="bg-green-100">
                {password.map((item, index) => (
                  <tr key={index}>
                    <td className=" flex items-center justify-center py-2 border border-white text-center">
                      <a href={item.site} target="_blank" rel="noreferrer">
                        {item.site}
                      </a>
                      <div
                        onClick={() => {
                          copyText(item.username);
                        }}
                        className=" size-7 flex items-center"
                      >
                        <lord-icon
                          className="cursor-pointer"
                          src="https://cdn.lordicon.com/lyrrgrsl.json"

                          trigger="hover"
                          style={{ width: "20px", height: "20px" }}
                        ></lord-icon>
                      </div>
                    </td>
                    <td className="py-2 border border-white text-center ">
                      <div className="flex items-center justify-center">
                        <span>{item.username}</span>
                        <div
                          onClick={() => {
                            copyText(item.username);
                          }}
                          className="size-7 flex items-center"
                        >
                          <lord-icon
                            className="cursor-pointer bold"
                            src="https://cdn.lordicon.com/lyrrgrsl.json"

                            trigger="hover"
                            style={{ width: "20px", height: "20px" }}
                          ></lord-icon>
                        </div>
                      </div>
                    </td>
                    <td className="  py-2 border border-white text-center ">
                      <div className="flex items-center justify-center">
                        <span>{item.password}</span>

                        <div
                          onClick={() => {
                            copyText(item.username);
                          }}
                          className=" flex items-center size-7"
                        >
                          <lord-icon
                            className="cursor-pointer"
                           src="https://cdn.lordicon.com/lyrrgrsl.json"
                            trigger="hover"
                            style={{ width: "20px", height: "20px" }}
                          ></lord-icon>
                        </div>
                      </div>
                    </td>

                    <td className="  py-2 border border-white text-center ">
                      <div className="flex items-center justify-center">
                                              
                          <lord-icon onClick={()=>{DeletePassword(item.id)}}
                            className="cursor-pointer mx-2 bold"
                            src="https://cdn.lordicon.com/wpyrrmcq.json"
                            trigger="hover"
                            style={{ width: "20px", height: "20px" }}
                          ></lord-icon>

                          <lord-icon onClick={()=>{EditPassword(item.id)}}
                            className="cursor-pointer bold"
                            src="https://cdn.lordicon.com/wuvorxbv.json"
                            trigger="hover"
                            style={{ width: "20px", height: "20px"}}
                          ></lord-icon>
                        </div>
                      
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
