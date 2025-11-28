import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import service from "../setappwrite/configure";
import { Button, Container } from '../components/index'
import parse from 'html-react-parser'
import { useSelector } from "react-redux";

function Posts() {
    const [post, setPost] = useState();
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);
    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            service.getPost(slug).then((post) => {
                if (post) {
                    console.log("Fetched post:", post);
                    setPost(post)
                    console.log("Fetched post:", post);
                    console.log("Featured image ID:", post?.featuredImage);
                    console.log("Image preview URL:", service.getFilePreview(post?.featuredImage));

                }
            })
        }
        else {
            navigate('/')
        }
    }, [slug, navigate])

    const deletePost = () => {
        service.deletePost(post.$id).then((status) => {
            if (status) {
                service.deletefile(post.featuredImage);
                navigate('/')
            }
        })
    }
    return post ? (
        console.log("image", service.getFilePreview(post.featuredImage)),
        <div className="py-10">
            <Container>
                <div className="relative bg-white dark:bg-gray-900 shadow-lg rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl">

                    {/* Featured Image */}
                    <div className="relative">
                        <img
                            src={service.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="w-full h-[400px] object-cover rounded-t-2xl"
                        />

                        {/* Author Controls */}
                        {isAuthor && (
                            <div className="absolute top-4 right-4 flex gap-3">
                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button
                                        bgColor="bg-green-500 hover:bg-green-600"
                                        className="text-white font-medium shadow-md px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105"
                                    >
                                        ✏️ Edit
                                    </Button>
                                </Link>
                                <Button
                                    bgColor="bg-red-500 hover:bg-red-600"
                                    onClick={deletePost}
                                    className="text-white font-medium shadow-md px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105"
                                >
                                    🗑 Delete
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Post Content */}
                    <div className="p-6">
                        {/* Title Block with light background */}
                        <div className="w-full mb-6 bg-gray-100 dark:bg-gray-800 rounded-lg px-5 py-3 shadow border">
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 tracking-tight text-center">
                                {post.title}
                            </h1>
                        </div>

                        {/* Content Section */}
                        <div className="browser-css bg-[#fdfdfd]  rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 leading-relaxed">
                            {parse(post.content)}
                        </div>
                    </div>
                </div>
            </Container>
        </div>


        // <div className="py-8">
        //     <Container>
        //         <div>
        //             <img
        //                 src={service.getFilePreview(post.featuredImage)}
        //                 alt={post.title}
        //                 className="rounded-xl"
        //             />

        //             {isAuthor && (
        //                 <div className="absolute right-6 top-6">
        //                     <Link to={`/edit-post/${post.$id}`}>
        //                         <Button bgColor="bg-green-500" className="mr-3">
        //                             Edit
        //                         </Button>
        //                     </Link>
        //                     <Button bgColor="bg-red-500" onClick={deletePost}>
        //                         Delete
        //                     </Button>
        //                 </div>
        //             )
        //             }
        //         </div>
        //         <div className="w-full mb-6">
        //             <h1 className="text-2xl font-bold">{post.title}</h1>
        //         </div>
        //         <div className="browser-css">
        //             {parse(post.content)}
        //         </div>
        //     </Container>
        // </div>
    ) : null;
}
export default Posts;