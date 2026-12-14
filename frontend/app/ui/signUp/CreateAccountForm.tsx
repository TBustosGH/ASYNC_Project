"use client";

import { useState } from "react";

import { saltAndHashPassword } from "@/app/lib/utils";
import { createUser } from "@/app/lib/users/utils";
import { redirect } from "next/navigation";
// Components
import Link from "next/link";
import BackButton from "@/app/ui/BackButton";
import {
    ArrowLeftIcon
} from "@heroicons/react/24/outline";


export default function CreateAccountForm() {
    const [username, setUsername] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");

    const inputs = [
        {
            label: "Username",
            type: "text",
            id: "username",
            placeholder: "Enter your username",
            value: username,
            minLength: 0,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value),
        },
        {
            label: "Name",
            type: "text",
            id: "name",
            placeholder: "Enter your name",
            value: name,
            minLength: 0,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value),
        },
        {
            label: "Email",
            type: "email",
            id: "email",
            placeholder: "Enter your email",
            value: email,
            minLength: 0,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
        },
        {
            label: "Password",
            type: "password",
            id: "password",
            placeholder: "Enter your password",
            value: password,
            minLength: 3,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value),
        },
        {
            label: "Confirm Password",
            type: "password",
            id: "confirmPassword",
            placeholder: "Confirm your password",
            value: confirmPassword,
            minLength: 3,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => setConfirmPassword(e.target.value),
        }
    ];

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        const pwHash = await saltAndHashPassword(password);
        const userId = await createUser(username, email, pwHash, name);

        if (userId) {
            alert("An error occurred while creating the account. Please try again.");
            return;
        }
        
        redirect("/signIn");
    }

    return (
        <div
            className="flex justify-center bg-gray-700 w-full h-screen"
        >
            <form
                onSubmit={handleSubmit}
                className="flex flex-col justify-center p-10 m-auto bg-gray-950 text-indigo-100 rounded w-150 h-200"    
            >
                {/* FORM HEADER */}
                <div className="flex">
                    {/* Go-Back arrow */}
                    <BackButton fallbackUrl="/home">
                        <ArrowLeftIcon className="w-10 hover:text-white hover:bg-gray-600 rounded-full" />
                    </BackButton>
                    {/* FORM TITLE */}
                    <h2
                        className="mb-3 ml-20 m-auto text-center font-extrabold text-4xl text-gray-700"
                    >
                        Create Account
                    </h2>
                </div>

                {/* INPUTS */}
                {inputs.map((input, index) => (
                    <label 
                        key={index}
                        htmlFor={input.id}
                        className="p-2 flex flex-col justify-items-center w-full font-semibold text-xl text-center"
                    >
                        <p>{input.label}</p>
                        <input
                            type={input.type}
                            id={input.id}
                            placeholder={input.placeholder}
                            value={input.value}
                            onChange={input.onChange}
                            required
                            minLength={input.minLength}
                            className="p-3 m-3 ml-auto mr-auto bg-gray-600 rounded hover:border-blue-300 border border-transparent w-full font-normal text-base"
                        />
                    </label>
                ))}

                <div>
                    <p>Already have an account?</p>
                    <Link href="/signIn" className="hover:underline hover:text-blue-300">
                        Sign in here
                    </Link>
                </div>


                {password !== confirmPassword && (
                    <p className="text-red-500 text-sm text-center">
                        Passwords do not match!
                    </p>
                )}

                <input 
                    type="submit"
                    disabled={password !== confirmPassword || password.length < 3 || confirmPassword.length < 3}
                    className="p-3 m-3 ml-auto mr-auto bg-gray-600 rounded hover:border-blue-300 hover:bg-gray-500 border border-transparent w-50 font-extrabold"
                />
            </form>
        </div>
    );
};