import React from 'react'
import Card from './Components/Card'

const App = () => {

  const designers = [
  {
    img: "https://i.pinimg.com/1200x/e6/92/15/e692151bfc86c7d523697aa0dbd1a5d0.jpg",
    name: "Aarav Sharma",
    designer: "UI/UX Designer",
    description: "Focused on creating user-friendly interfaces with clean and modern design principles."
  },
  {
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    name: "Neha Verma",
    designer: "UI Designer",
    description: "Specializes in visual design, color theory, and responsive layouts for web and mobile apps."
  },
  {
    img: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
    name: "Rohit Kumar",
    designer: "UX Designer",
    description: "Works on user research, wireframing, and improving overall product usability."
  },
  {
    img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    name: "Priya Singh",
    designer: "Product Designer",
    description: "Combines UI and UX skills to design end-to-end digital products with great user experience."
  },
  {
    img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    name: "Ankit Patel",
    designer: "UI/UX Designer",
    description: "Passionate about building intuitive interfaces and smooth user journeys."
  }
];


  return (
   <div className="main">
    {designers.map(function(elem,index){
      return <Card key={index} 
      img={elem.img}
      name={elem.name}
      designer={elem.designer}
      description={elem.description}
       />
    })}
   </div>
  )
}

export default App
