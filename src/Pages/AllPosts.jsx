import React,{useState} from "react";
import { Container } from "../components";
import service from "../setappwrite/configure";
import { useEffect } from "react";
// import PostCard from "../components/postcaed";
import PostCard from "../components/postcard.jsx";

function AllPosts(){
    const [posts,setPosts] = useState([])
    useEffect(()=>{},[])
    service.getposts([]).then((posts)=>{
        if(posts){
            setPosts(posts.documents)
        }
    })

    return(
        <div className='w-full py-8'>
        <Container>
            <div className='flex flex-wrap'>
                {posts.map((post) => (
                    <div key={post.$id} className='p-2 w-1/4'>
                        <PostCard {...post} />
                    </div>
                ))}
            </div>
            </Container>
    </div>
    )
}
export default AllPosts;