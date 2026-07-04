import axios from "axios"
import { useNavigate } from "react-router-dom";

const Createpost = () => {

    const navigate = useNavigate()

    const handleSubmit = async (e) =>{
        e.preventDefault()   //this is to prevent automatic reloading of page after form submission 

        const formData = new FormData(e.target)

        axios.post("http://localhost:3000/create-post", formData)
        .then((res)=>{
            navigate("/feed")

            alert("Post created successfully")
            e.target.reset()
        })
        .catch((err)=>{
            console.log(err)
            alert("Error creating post")
        })
    }


  return (   
    <section className ='create-post-section'>
        <h1>Create Post</h1>

        <form onSubmit={handleSubmit}>
            <input type="file" name='image' accept = "image/*"/>
            <input type="text" name = "caption" placeholder='enter caption' required />
            <button type='submit'>Submit</button>
        </form>
    </section>
    );
}

export default Createpost;