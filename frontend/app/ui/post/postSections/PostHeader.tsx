import type {
    typePost
} from "@/app/lib/definitions";
import Link from "next/link";
import {
    UserCircleIcon
} from "@heroicons/react/24/outline";

type PostHeaderProps = {
    post: typePost;
};

export default function PostHeader({ post }: PostHeaderProps) {
    return(
        <div
            className="flex flex-row"
        >
            <Link
                href={`/profile/${post.user.id}`}
                onClick={(e) => e.stopPropagation()}
                className="flex w-fit h-fit text-indigo-100 p-3"
            >
                {/* This Icon Is Used For Testing, Must Be Replaced When Images Are Supported */}
                <UserCircleIcon className="w-24"/>
                {/* USER DATA */}
                <div className="pt-6 pb-6">
                    <div>
                        <p className="text-xl font-extrabold hover:underline">{post.user.username}</p>

                        {post.user.email 
                        ? (
                            <p className="text-gray-600">
                                @{post.user.email}
                            </p>
                        ) : null}
                    </div>
                </div>
            </Link>
        </div>
    );
};