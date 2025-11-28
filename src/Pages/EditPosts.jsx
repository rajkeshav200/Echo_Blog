import React,{ useState,useEffect } from "react";
// import Postform from "../postform/postForm";
import { Postform } from "../components";
import Container from "../components/container/container";
import service from "../setappwrite/configure";
import { useParams,useNavigate } from "react-router-dom";

function EditPost(){
    const [post,setPost] = useState(null)
    const {slug} = useParams();
    const navigate = useNavigate();

    useEffect(()=>{
        if(slug){
            service.getPost(slug).then((post)=>{
                setPost(post)
            })
        }else{
            navigate('/')
        }

    },[slug,navigate])

    return(
        <div>
            <Container>
                <Postform post={post}/>
            </Container>
        </div>
    )
}
export default EditPost;