import { gql } from "@apollo/client";

// Will return all available post using getAllPosts query from the backend, I should add a limit and an offset later
//TODO: Add limit and offset parameter, to limit the amount of posts this request should return
const GET_POSTS = gql`
    query GetPosts {
        getAllPosts {
            id
            content
            createdAt
            user {
                id
                username
                avatarUrl
                email
            }
        }
    }
`;

export type PostsData = Array<{
    id: number;
    content: string;
    createdAt: string;
    user: {
        id: number;
        username: string;
        avatarUrl?: string;
        email: string;
    };
}> | null;

// Will return a specific post (getPost query) with its comments (getComments query)
const GET_POST = gql`
    query GetPost(
        $getPostId: ID!, 
        $parentId: ID!
    ) {
        getPost(id: $getPostId) {
            id
            content
            createdAt
            user {
                id
                username
                avatarUrl
                email
            }
        }
        
        getComments(parentId: $parentId) {
            count
            rows {
                id
                content
                createdAt
                user {
                    id
                    username
                    avatarUrl
                    email
                }
            }
        }
    }
`;

export type PostData = {
    getPost: {
        id: number;
        content: string;
        createdAt: string;
        user: {
            id: number;
            username: string;
            avatarUrl?: string;
            email: string;
        } 
    };
    getComments: {
        count: number;
        rows: Array<{
            id: number;
            content: string;
            createdAt: string;
            user: {
                id: number;
                username: string;
                avatarUrl?: string;
                email: string;
            }
        }>;
    };
};

const CREATE_POST = gql`
    mutation CreatePost(
        $userId: ID!,
        $content: String!
    ) {
        createPost(
            userId: $userId,
            content: $content
        ) {
            id
        }
    }
`;

const DELETE_POST = gql`
    mutation DeletePost(
        $postId: ID!
    ) {
        deletePost(id: $postId)
    }
`;

const UPDATE_POST = gql`
    mutation UpdatePost(
        $postId: ID!,
        $content: String!
    ) {
        updatePost(id: $postId, content: $content) {
            id
            content
        }
    }
`;


export default {
    GET_POSTS,
    GET_POST,
    CREATE_POST,
    DELETE_POST,
    UPDATE_POST
};