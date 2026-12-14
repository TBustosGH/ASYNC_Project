"use server";

import { query, getClient } from "@/app/lib/graphql/ApolloClient";
import definitions, { 
    type UserFullData
} from "./definitions";

export const getUserData = async (userId: Number) => {
    try {
        if (!userId) {
            throw new Error("Cannot fetch a user if not userId is given.");
        }

        const { data, error } = await query({
            query: definitions.GET_USER,
            variables: {
                userId: userId
            }
        });

        if (error) {
            throw new Error(error.message);
        }

        const { getUser, getPostsByUser }: UserFullData = data;

        return { getUser, getPostsByUser };
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
    }
};

export const createUser = async (username: string, email: string, pwHash: string, name: string) => {
    try {
        if (!username || !email || !pwHash || !name) {
            throw new Error("Cannot create a user if not all required fields are given.");
        }

        const { data, error } = await getClient().mutate({
            mutation: definitions.CREATE_USER,
            variables: {
                username: username,
                email: email,
                passwordHash: pwHash,
                name: name
            },
        });

        if (error) {
            throw new Error(error.message);
        }
        
        return data?.createUser?.id;
    } catch (error) {
        let errorMessage = "An error occurred while creating the user: ";
        if (error instanceof Error) {
            errorMessage += error.message;
        }
        throw new Error(errorMessage);
    }
};