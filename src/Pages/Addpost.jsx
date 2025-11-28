import React from "react";
import { Container } from "../components";
import Postform from "../components/postForm/postForm";

function AddPosts() {
    return (
        <div  className='py-8'>
            <Container>
                <Postform />
            </Container>
        </div>
    )
}
export default AddPosts