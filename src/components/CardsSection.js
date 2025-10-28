import React from "react"; 
import Card from "./Card";

const listings = [
    {
        img:"/BukitBintang.jpg",
        title: "Cozy Apartment",
        location: "Bukit Bintang",
        price: "RM600/night",
    },

    {
        img:"/Cheras.jpg",
        title:"Modern Studio",
        location:"Cheras",
        price:"RM550/night",
    },

     {
        img:"/PetalingJaya.jpg",
        title:"Modern Condominium",
        location:"Petaling Jaya",
        price:"RM560/night",
    },

     {
        img:"/DatukKeramat.jpg",
        title:"Cozy Apartment",
        location:"DatukKeramat",
        price:"RM600/night",
    },
];

const CardsSection = () => {
    return(
        <section className="px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {listings.map((listing,index)=>(
                <Card key={index}{...listing} />
            ))}
        </section>
    );
}; 

export default CardsSection;   
