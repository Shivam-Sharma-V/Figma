"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
    const [role, setRole] = useState("Investor");
    const [show, setShow] = useState(false);
    return (
        <div className="min-h-screen bg-gray-200 flex">
            <div className="w-full lg:w-[65%] flex items-center justify-center px-3 py-6">
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <div className="text-center font-700 text-[22px] lg:text-left text-[#4F46E5] font-extrabold mb-10">
                    <i >
                        RAZESEED
                    </i>
                    </div>
                    {/* Card */}
                    <div className="bg-gray-50 rounded-2xl p-5 shadow-sm">
                        <h2 className="text-xl font-semibold">Login</h2>
                        <p className="text-gray-500 text-sm mt-1">
                            Get started in minutes. No credit card required.
                        </p>
                        {/* Toggle */}
                        <div className="inline-flex bg-gray-100 rounded-lg p-1 mt-4">
                            {["Founder", "Investor"].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setRole(item)}
                                    className={`flex-1 py-1 px-8 text-sm rounded-md font-medium transition
                 ${role === item
                                            ? "bg-[#4F46E5] text-white shadow"
                                            : "text-gray-600"
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                        {/* Fields */}
                        <div className="space-y-4 mt-5">
                            <div className="mb-2">
                                <label className="text-xs font-bold text-gray-600">Email Address</label>
                                <input
                                    defaultValue="abc@abc.com"
                                    className="w-full mt-1 bg-gray-100 rounded-lg px-3 py-3 text-xm outline-none"
                                />
                            </div>
                            <div className="mb-2">
                                <label className="text-xs font-bold text-gray-600">Password</label>
                                <div className="relative mt-1">
                                    <input
                                        type={show ? "text" : "password"}
                                        defaultValue="abcdfes%ghyui"
                                        className="w-full bg-gray-100 rounded-lg px-3 py-3 text-xm outline-none pr-10"
                                    />
                                    {/* Eye */}
                                    <button
                                        type="button"
                                        onClick={() => setShow(!show)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4F46E5] text-sm"
                                    >
                                        👁
                                    </button>
                                </div>  
                                <div className="text-right mt-1">
                                    <a className="text-xs text-gray-500 hover:text-[#4F46E5] cursor-pointer">
                                        Forgot Password ?
                                    </a>
                                </div>
                            </div>
                            <button className="w-full bg-[#4F46E5] hover:bg-indigo-700 text-white py-2 rounded-xl font-medium mt-2">
                                Login
                            </button>
                            <p className="text-center text-sm text-gray-600 mt-2">
                                Don’t have an account?{" "}
                                <Link href="/signup" className="text-[#4F46E5] font-semibold">
                                    Signup
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hidden lg:flex lg:w-[35%] relative overflow-hidden rounded-l-[40px]">
             
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-indigo-700 to-indigo-500" />
              
                <div className="relative z-10 p-12 text-white max-w-xl">
                    <h2 className="text-3xl font-semibold leading-tight">
                        From idea to <br /> investment, faster
                    </h2>
                    <p className="mt-4 text-white/95 text-sm">
                        Generate AI pitches, plan milestones, get verified,<br/>
                        and connect with the right investors—all in one<br/>
                        structured platform.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 h-[80%] w-[100%] z-10">
                    <Image
                        src="/boy.png"
                        alt="login"
                        fill
                        className="object-contain object-bottom-right"
                        priority
                    />
                </div>
            </div>
        </div>
    );
}