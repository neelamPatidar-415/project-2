import { useSelector } from 'react-redux';
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { asyncdeleteuser, asynclogoutuser, asyncupdateuser } from '../../store/actions/userAction';

function Profile() {
  const {users} = useSelector((state)=> state.userReducer);
  const id = users.id;

  const { register, handleSubmit } = useForm({ defaultValues: users });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const updateuserHandler = (data) => {
    dispatch(asyncupdateuser(data, id));
    toast.success("user updated!!");
    // navigate("/");
  };

  const deleteUserHandler = () => {
    dispatch(asyncdeleteuser(id));
    toast.error("Account deleted!!");
    navigate("/register");
  };

  const logoutHandler = () => {
    dispatch(asynclogoutuser());
    toast.error("Logged out!!");
    navigate("/login");
  };

  return users ? (
    <>
      <div className="m-7 w-screen p-2 relative mr-3 flex flex-col gap-3 justify-center items-top">
          <h1 className="text-5xl font-thin mb-0 font-sans">{users.username}</h1>
          <small className='mt-0'>{users.email}</small>
          <hr className=' w-[80vw]'/>
      </div>
        <>
          <form
            onSubmit={handleSubmit(updateuserHandler)}
            className="flex flex-col m-7 gap-y-3 font-sans"
          >
            <input
              {...register("username")}
              className="outline-0 text-2xl border-b-2 p-2 w-[60%]"
              type="text"
              placeholder="Name"
            />
            <input
              {...register("email")}
              className="outline-0 text-2xl border-b-2 p-2 w-[60%]"
              type="text"
              placeholder="me@gmail.com"
            />
            <input
              {...register("password")}
              className="outline-0 text-2xl border-b-2 p-2 w-[60%]"
              type="text"
              placeholder="*******"
            />
            <button className="text-2xl mt-4 w-[60%] border-2 border-black bg-green-600 text-white cursor-pointer hover:scale-[1.1] duration-150 rounded p-1 ">
              Update Profile
            </button>
          </form>
          <button
          
            onClick={handleSubmit(logoutHandler)}
            className="text-2xl ml-8 w-[55%] border-2 border-black bg-red-400 text-white cursor-pointer hover:scale-[1.1] duration-150 rounded p-1 "
          >
            Logout
          </button>
          <button
          type='button'
            onClick={handleSubmit(deleteUserHandler)}
            className="text-2xl ml-8 w-[55%] mt-5 block border-2 border-black bg-red-700 text-white cursor-pointer hover:scale-[1.1] duration-150 rounded p-1 "
          >
            Delete User
          </button>
        </>
    </>
  ) : (
    "Loading...."
  );
}

export default Profile;