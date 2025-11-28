import React, { useCallback } from "react";
import service from "../../setappwrite/configure.js";
import { useFormAction } from "react-router-dom";
import { Button, Input, RTE, Select } from "../index";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";

export default function Postform({ post }) {
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        }
    });

    const navigate = useNavigate()
    const userData = useSelector((state) => state.auth.userData)
    console.log("userData is",userData)

//     if (!userData) {
//   console.error("User not logged in — cannot create post");
//   alert("Please log in before creating a post");
//   return;
// }


    const submit = async (data) => {
        try {
            if (post) {
                const newfile = await data.image[0] ? service.uploadFile(data.image[0]) : null;

                if (newfile) {
                    await service.deletefile(post.featuredImage);
                }

                const dbpost = await service.updatePost(post.$id, {
                    ...data,
                    featuredImage: newfile ? newfile.$id : undefined
                })
                if (dbpost) {
                    navigate(`/post/${dbpost.$id}`)
                }
            } else {
                console.log("selected file",data.image)
                const newfile = await service.uploadFile(data.image[0]);

                if (newfile) {
                    const fileId = newfile.$id;
                    data.featuredImage = fileId
                    const dbpost = await service.createPost({ ...data, userId: userData.$id })

                    if (dbpost) {
                        navigate(`/post/${dbpost.$id}`)
                    }
                }
            }
        } catch(error) {
            console.log("error",error)
        }
    }

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");

        return "";
    }, []);

    React.useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title"
                    placeholder="enter Title"
                    className='mb-4'
                    {...register("title", {
                        required: true
                    })}
                />

                <Input
                    label="Slug:"
                    placeholder="Slug"
                    className='mb-4'
                    {...register("slug", {
                        required: true
                    })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true })
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>

            <div>
                <Input
                    label="Featured Image:"
                    type="file"
                    className='mb-4'
                    accept="image/png,image/jpg,image/gif"
                    {...register("image", {
                        required: !post
                    })}
                />
                {post && (
                    <div>
                        <img
                            src={service.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    )
}