"use eclient";

import {
    useEffect, useState
} from "react";
import type { typePost } from "../../lib/definitions";
import { useSession } from "next-auth/react";

interface PostOptionsMenuProps {
    post: typePost;
};

export default function PostOptionsMenu({ post }: PostOptionsMenuProps) {
    const { data: session } = useSession();
    const currentUserId = session?.user?.id;

    const [isOpen, setIsOpen] = useState(false);

    if (post.user.id.toString() !== currentUserId) {
        return null;
    }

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
                    className="flex flex-col bg-gray-800 p-2 rounded absolute"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        type="button"
                        className="justify-start text-left"
                    >
                        Edit
                    </button>

                    <button
                        type="button"
                        className="justify-start text-left"
                    >
                        Delete
                    </button>
                </div>
            )}
        </div>
    );
};