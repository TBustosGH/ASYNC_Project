"use client";

import type {
    typePost
} from "@/app/lib/definitions";
import { parseDateTime } from "@/app/lib/utils";
import PostHeader from "./postSections/PostHeader";
import PostOptionsMenu from "./postSections/PostOptionsMenu";
import PostContent from "./postSections/PostContent";

type SinglePostProps = {
    post: typePost;
};

export default function SinglePost({ post }: SinglePostProps) {
    const uploadedDateTime = parseDateTime(post.createdAt);
    
    return (
        <div className="bg-gray-900 flex flex-col w-full">
            {/* POST HEADER */}
            <div
                className="flex flex-row"
            >
                <PostHeader post={post} />
                {/* POST OPTIONS MENU */}
                <PostOptionsMenu post={post} />
            </div>
            {/* POST CONTENT */}
            <PostContent content={post.content} uploadedDateTime={uploadedDateTime}/>
        </div>
    );
};