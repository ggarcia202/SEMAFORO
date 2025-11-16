import React, { useEffect, useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	const [ligth, setLigth] = useState("null")
	const selectedColor = (e) => {
		setLigth(e.target.id)
	}

	useEffect(()=>{
		console.log("el color actual es:",ligth)
	},[ligth]) 

	return (
		<div className="text-center">
            <div className={`red mb-1 ${ligth === "red" ? "glow" : ""}`} id= "red"
			onClick={(event)=>{selectedColor(event)}}
			>red</div>
			<div className={`yellow mb-1 ${ligth === "yellow" ? "glow" : ""}`} id= "yellow"
			onClick={(event)=>{selectedColor(event)}}
			>yellow</div>
			<div className={`green mb-1 ${ligth === "green" ? "glow" : ""}`} id="green"
			onClick={(event)=>{selectedColor(event)}}
			>green</div>
		</div>
	);
};



export default Home;