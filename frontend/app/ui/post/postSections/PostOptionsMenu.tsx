"use eclient";

import {
    useState, useTransition
} from "react";
import { redirect } from "next/navigation";
import type { typePost } from "../../../lib/definitions";
import { useSession } from "next-auth/react";
import { deletePost } from "@/app/lib/posts/utils";


interface PostOptionsMenuProps {
    post: typePost;
};

export default function PostOptionsMenu({ post }: PostOptionsMenuProps) {
    const { data: session } = useSession();
    const currentUserId = session?.user?.id;
    
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [isPending, startTransition] = useTransition();

    // Don't render the options menu if the user's id differs from the post's user id
    if (post.user.id.toString() !== currentUserId) {
        return null;
    }

    const optionsMenu = [
        {
            label: "Edit",
            action: () => {
                console.log("Edit clicked");
            }
        },
        {
            label: "Delete",
            action: (id: number) => {
                startTransition(() => {
                    deletePost(id);
                });
                redirect("/home");
            },
        },
    ];

    

    return (
        <div
            className="h-fit w-fit p-1 mt-1 mb-1 mr-2 ml-auto"
        >
            <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                aria-label="Post options"
                onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(!isOpen);
                }}
                className="hover:bg-gray-500 hover:rounded-full hover:cursor-pointer p-2 text-white font-medium"
            >
                ⋮
            </button>

            {isOpen && (
                <div 
                    role="menu" 
                    aria-label="Post options menu"
                    className="flex flex-col bg-gray-800 text-white pt-2 pb-2 rounded absolute"
                    onClick={(e) => e.stopPropagation()}
                >
                    {optionsMenu.map((option, index) => (
                        <button
                            key={index}
                            type="button"
                            disabled={isPending}
                            className="justify-start text-left w-full pl-2 pr-2 hover:cursor-pointer hover:bg-gray-500"
                            onClick={() => option.action(Number(post.id))}
                        >
                            {option.label === "Delete" && isPending ? "Deleting..." : option.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};