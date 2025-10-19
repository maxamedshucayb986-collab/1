
import News from "./News"
import Saacid from "./Saacid"
import Uual from "../Uual"


  const Data =[
    {
      id :1,
      Image :"https://i.pinimg.com/736x/6a/48/43/6a4843339613fc9816bf81434ea9a99e.jpg",
      name :"muuse",
      time :"2hr",
      desc : "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Commodi maiores, illum esse earum impedit exercitationem.",
      ImagePost :"https://i.pinimg.com/736x/85/aa/5f/85aa5fc5d5b8364ba8e54e53e1b86a42.jpg",
      like : 1,
      Comment :5,
      share :9,
    },
  ]
  
  
  function App () {
    return(
      <div className="flex justify-between">
        <Uual />
        <Saacid Data={Data}/>
        <News />
      </div>
    )
  }


  export default App