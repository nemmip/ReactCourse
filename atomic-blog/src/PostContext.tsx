import { createContext, useContext, useState } from "react";
import { Post } from "./types";
import { createRandomPost } from "./utils/createRandomPost";

type PostContextType = {
    posts: Post[];
    onClearPosts: () => void;
    onAddPost: (post: Post) => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
};
// 1) CREATE A CONTEXT
const PostContext = createContext<PostContextType | null>(null);

const PostProvider = ({ children }: { children: React.ReactNode }) => {
    const [posts, setPosts] = useState(() =>
        Array.from({ length: 30 }, () => createRandomPost())
    );
    const [searchQuery, setSearchQuery] = useState("");

    // Derived state. These are the posts that will actually be displayed
    const searchedPosts =
        searchQuery.length > 0
            ? posts.filter((post) =>
                `${post.title} ${post.body}`
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase())
            )
            : posts;

    function handleAddPost(post: Post) {
        setPosts((posts) => [post, ...posts]);
    }

    function handleClearPosts() {
        setPosts([]);
    }

    return <PostContext.Provider value={{
        posts: searchedPosts,
        onClearPosts: handleClearPosts,
        onAddPost: handleAddPost,
        searchQuery,
        setSearchQuery
    }}>{children}</PostContext.Provider>
}

const usePosts = () => {
    const context = useContext(PostContext);
    if (!context) {
        throw new Error("usePosts must be used within a PostProvider");
    }
    return context;
}

export { PostProvider, usePosts };