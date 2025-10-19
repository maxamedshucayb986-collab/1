import {  useState } from "react";


function Cali({Data}) {


  const [Like , setLike] = useState(0)
    return(
        <div className="w-[500px] h-[650px] ml-100  border to-blue-500">
          <div className="flex pl-3 pt-5">
            <img className="w-[50px] h-[50px] rounded-full" src={Data.Image} alt="" />
            <div className="text-blue-500">
            <h1 className="font-bold pt-3 pl-2">{Data.name}</h1>
            <h1 className="font-light pl-2">{Data.time}</h1>
            </div>
          </div>

          <div className="pt-3 pl-4">
            <p className="text-blue-500">{Data.desc}</p>
          </div>

          <div className="mt-13 ml-11">
            <img className="w-[400px] h-[400px] rounded-[10px]" src={Data.ImagePost} alt="" />
          </div>

          <div className="flex gap-7 mt-3 ml-16">
            <h1 onClick={() => setLike(Like +1)} className="w-[90px] h-[40px] bg-blue-500 text-white rounded-3xl pl-8 pt-2"><i class="fa-regular fa-thumbs-up"></i></h1>
            <h1 className="w-[100px] h-[40px] bg-blue-500 text-white rounded-2xl pl-10 pt-2"><i class="fa-solid fa-share"></i></h1>
            <h1 className="w-[120px] h-[40px] bg-blue-500 text-white rounded-2xl pl-11 pt-2"><i class="fa-solid fa-comment"></i></h1>
          </div>
        </div>
    )
}

export default Cali