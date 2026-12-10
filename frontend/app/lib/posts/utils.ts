"use server";

import { query } from "../graphql/ApolloClient";
import { getClient } from "@/app/lib/graphql/ApolloClient";
import definitions, { type PostData, } from "./definitions";
import { revalidatePath } from "next/cache";


export const getPosts = async () => {
    try {
        const { data, error } = await query({ query: definitions.GET_POSTS });

        if (error) {
            throw new Error(error.message);
        }

        return data.getAllPosts;
    } catch (error) {
        if (error instanceof Error) {
            throw Error(error.message);
        }
    }
};

export const getOnePost = async (postId: number) => {
    try {
        if (!postId) {
            throw new Error("Cannot fetch a post if not postId is given.");
        }

        const { data, error } = await query({ 
            query: definitions.GET_POST, 
            variables: {
                parentId: postId,
                getPostId: postId,
            },
        });

        if (error) {
            throw new Error(error.message);
        }

        const { getPost, getComments }: PostData = data;

        return { getPost, getComments };
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
    }
};

export const deletePost = async (postId: number) => {
    try {
        if (!postId || isNaN(postId)) {
            throw new Error("Cannot delete a post if not postId is given.");
        }

        const { error } = await getClient().mutate({
            mutation: definitions.DELETE_POST,
            variables: {
                postId: postId,
            },
        });

        if (error) {
            throw new Error(error.message);
        }

        revalidatePath("/home");
    } catch (error) {
        let errorMessage = "An error occurred while deleting the post: ";
        if (error instanceof Error) {
            errorMessage += error.message;
        }
        throw new Error(errorMessage);
    }
};