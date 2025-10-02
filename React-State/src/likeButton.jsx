import { useState } from "react";

export default function LikeButton() {
   let [isLiked, setIsLiked] = useState(false);
    let [clicks,setClicks] = useState(0);

    const likeStyle = { color: "red" };

   let toggleLike = () => {
    setIsLiked(!isLiked);
    setClicks(clicks+1);
   };
    return (
        <div>
            <p onClick = {toggleLike}>
             {
                isLiked ? (
                    <i className="fa-solid fa-heart" style={likeStyle}></i>
                ):
                (
                    <i className="fa-regular fa-heart"></i>
                )
             }
               
            </p>
        </div>
    )
}  