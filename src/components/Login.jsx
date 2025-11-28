import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { login as authLogin } from "../store/authslice";
import authservice from "../setappwrite/authUser";
import { Button, Logo, Input } from "./index"
import { useDispatch } from "react-redux";
import { useFormAction } from "react-router-dom";
import { useForm } from "react-hook-form";

function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [showPassword, setshowPassword] = useState(false);
    const [error, setError] = useState();
    const { register, handleSubmit, reset } = useForm();

    const login = async (data) => {
        setError("");
        try {
            const sessions = await authservice.login(data);
            if (sessions) {
                const userdata = await authservice.getCurrentUser()
                authservice.getCurrentUser().then(console.log)
                if (userdata) dispatch(authLogin(userdata));
                navigate("/")
            }
        } catch (error) {
            setError(error.message);
            reset()
        }
    }
    return (
        <div
            className='flex items-center justify-center w-full'
        >
            <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
                <div className="mb-2 flex justify-center">
                    <span className="inline-block w-full max-w-[100px]">
                        <Logo width="100%" />
                    </span>
                </div>
                <h2 className="text-center text-2xl font-bold leading-tight">Sign in to your account</h2>
                <p className="mt-2 text-center text-base text-black/60">
                    Don&apos;t have any account?&nbsp;
                    <Link
                        to="/signup"
                        className="font-medium text-primary transition-all duration-200 hover:underline"
                    >
                        Sign Up
                    </Link>
                </p>
                {error && <p className="text-red-600 mt-8 text-center">{error}</p>}
                <form onSubmit={handleSubmit(login)} className="mt-8">
                    <div className="space-y-5">
                        <Input
                            label="email"
                            placeholder="enter your email"
                            type="email"
                            {...register("email", {
                                required: true,
                                validate: {
                                    matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                        "Email address must be a valid address",
                                }
                            })}
                        />
                        {/* <div className="relative mb-3">
                            <Input
                                label="Password: "
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                {...register("password", {
                                    required: true,
                                })}
                            />
                            <button
                                onClick={() => setshowPassword(!showPassword)}
                                className="absolute inset-y-0 right-3 flex items-center text-gray-500"
                            >   
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div> */}
                        <div className="relative">
                            <Input
                                label="Password:"
                                className="pr-10" // add space for the icon
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                {...register("password", { required: true })}
                            />

                            <div className="absolute right-3 bottom-3 flex items-center text-gray-500">
                                <button
                                    type="button"
                                    onClick={() => setshowPassword(!showPassword)}
                                    className="focus:outline-none"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                        > Sign-in
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default Login