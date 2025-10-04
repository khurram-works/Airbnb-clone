import React from "react";
import Container from "./imagesdiv";
import firstImage from './assets/first.avif';
import secondImage from './assets/second.avif';
import thirdImage from './assets/third.avif';
import fourthImage from './assets/fourth.avif';
import fifthImage from './assets/five.avif';
import sixthImage from './assets/sixth.avif';
import seventhImage from './assets/seventh.avif';
import eigthImage from './assets/eigth.avif';
import ninthImage from './assets/ninth.avif';
import tenthImage from './assets/tenth.avif';
import eleventhImage from './assets/eleventh.avif';
import twelfthImage from './assets/twelfth.avif';
import thirteenthImage from './assets/thirteenth.avif';
import fourteenthImage from './assets/fourteenth.avif';
import oneImage from './assets/one.avif';
import twoImage from './assets/two.avif';
import threeImage from './assets/three.avif';
import fourImage from './assets/four.avif';
import fiveImage from './assets/fifth.avif';
import sixImage from './assets/six.webp';
import sevenImage from './assets/seven.avif';
import eightImage from './assets/eight.avif';
import nineImage from './assets/nine.avif';
import tenImage from './assets/ten.avif';
import elevenImage from './assets/eleven.avif';
import tewelveImage from './assets/tewelve.avif';
import thirteenImage from './assets/thirteen.avif';
import fourteenImage from './assets/fourteen.avif';
import fifteenImage from './assets/fifteen.avif';
import sixteenImage from './assets/16.avif';
import seventeenImage from './assets/seventeen.avif';
import eighteenImage from './assets/eighteen.avif';
import nineteenImage from './assets/nineteen.avif';
import twentyImage from './assets/twenty.avif';
import twentyoneImage from './assets/twentyone.avif';
import twentytwoImage from './assets/twentytwo.jpg';
import twentythreeImage from './assets/twentythree.avif';
import twentyfourImage from './assets/twentyfour.avif';
import twentyfiveImage from './assets/1.avif';
import one from './assets/2.avif';
import two from './assets/3.avif';
import three from './assets/4.avif';
import four from './assets/5.avif';
import five from './assets/6.avif';
import six from './assets/7.avif';
import seven from './assets/8.avif';
import eight from './assets/9.avif';
import nine from './assets/10.avif';
import ten from './assets/11.avif';
import it from './assets/it.avif';
import it1 from './assets/it1.avif';
import it2 from './assets/it2.avif';
import it3 from './assets/it3.avif';
import it4 from './assets/it4.avif';
import it5 from './assets/it5.avif';
import it6 from './assets/it6.avif';
import { Link } from "react-router-dom";




function Main(){

    const oldProducts = [
        {url: firstImage, apartment: "Congo in Islamabad", price: "69", rating: '5.0', id:1},
        {url: secondImage, apartment: "Apartment in Islamabad", price: "48", rating: '5.0'},
        {url: thirdImage, apartment: "Guest Suite in Islamabad", price: "53", rating: '4.87'},
        {url: fourthImage, apartment: "Apartment in Islamabad", price: "53", rating: '4.88'},
        {url: fifthImage, apartment: "Apartment in Islamabad", price: "51", rating: '4.98'},
        {url: sixthImage, apartment: "Apartment in Rawalpindi", price: "56", rating: '5.0'},
        {url: seventhImage, apartment: "Apartment in Islamabad", price: "137", rating: '4.94'},
        {url: it, apartment:"Condo in Islamabad", price:"141", rating:"5.0"}
    ]

    const newproducts = [
        {url: eigthImage, apartment: "Apartment in Rawalpindi", price: "39", rating: '4.97'},
        {url: ninthImage, apartment: "Apartment in Rawalpindi", price: "60", rating: "5.0"},
        {url: tenthImage, apartment: "Apartment in Islamabad", price:"58", rating:"5.0"},
        {url: eleventhImage, apartment: "Condo in Islamabad", price:"69", rating:"5.0"},
        {url: twelfthImage, apartment: "Apartment in Rawalpindi", price:"71", rating:"4.97"},
        {url: thirteenthImage, apartment: "Apartment in Rawalpindi", price:"48", rating:"5.0"},
        {url: fourteenthImage, apartment: "Condo in Rawalpindi", price:"37", rating:"4.83"},
        {url: it1, apartment: "Apartment in Islamabad", price:"40", rating:"4.93"}


    ]

    const karachiflats=[
        {url: oneImage, apartment: "Room in Karachi", price:"58", rating:"4.85"},
        {url: twoImage, apartment: "Condo in Karachi", price:"88", rating:"4.99"},
        {url: threeImage, apartment: "Apartment in Karachi", price:"39", rating:"4.94"},
        {url: fourImage, apartment: "Apartment in Karachi", price:"115", rating:"4.94"},
        {url: fiveImage, apartment: "Room in Karachi", price:"27", rating:"5.0"},
        {url: sixImage, apartment:"Apartment in Karachi", price:"86", rating:"5.0"},
        {url: sevenImage, apartment:"Room in Karachi", price:"51", rating:"4.97"},
        {url: it2, apartment: "Apartment in Karachi", price:"143", rating:"4.93"}


    ]

    const nathiagali=[
        {url: eightImage, apartment: "Cabin in Nathia Gali", price:"194", rating:"5.0"},
        {url: nineImage, apartment: "Condo in Murree", price:"55", rating:"4.79"},
        {url: tenImage, apartment: "Condo in Murree", price:"104", rating:"5.0"},
        {url: elevenImage, apartment: "Hotel in Changla Gali", price:"158", rating:"5.0"},
        {url: tewelveImage, apartment: "Home in Ayubia", price:"320", rating:"4.86"},
        {url: thirteenImage, apartment:"Apartment in Murree", price:"167", rating:"4.89"},
        {url: fourteenImage, apartment:"Apartment in Murree", price:"279", rating:"5.0"},
        {url: it3, apartment: "Apartment in Murree", price:"398", rating:"5.0"}


    ]

    const murree=[
        {url: fifteenImage, apartment: "Condo in Murree", price:"70", rating:"4.96"},
        {url: sixteenImage, apartment: "Apartment in Murree", price:"135", rating:"4.88"},
        {url: seventeenImage, apartment: "Condo in Murree", price:"115", rating:"5.0"},
        {url: eighteenImage, apartment: "Apartment in Murree", price:"69", rating:"4.88"},
        {url: nineteenImage, apartment: "Condo in Bhurban", price:"79", rating:"4.85"},
        {url: twentyImage, apartment:"Apartment in Murree", price:"96", rating:"4.91"},
        {url: twentyoneImage, apartment:"Apartment in Murree", price:"167", rating:"4.89"},
        {url: it4, apartment: "Apartment in Murree", price:"281", rating:"5.0"}


    ]

    const london=[
        {url: twentytwoImage, apartment: "Place to stay in Hillingdon", price:"181", rating:"4.98"},
        {url: twentythreeImage, apartment: "Room in Lambeth", price:"125", rating:"4.89"},
        {url: twentyfourImage, apartment: "Room in London", price:"156", rating:"4.90"},
        {url: twentyfiveImage, apartment: "Apartment in Norbury", price:"178", rating:"4.98"},
        {url: one, apartment: "Room in West Kesington", price:"183", rating:"4.93"},
        {url: two, apartment:"Place to stay in Wandsworth", price:"281", rating:"4.97"},
        {url: three, apartment:"Room in Southwark", price:"131", rating:"4.91"},
        {url: it5, apartment: "room in Southwark", price:"200", rating:"4.81"}


    ]

    const kaulalumpur=[
        {url: four, apartment: "Apartment in Bukit Bintang", price:"67", rating:"4.91"},
        {url: five, apartment: "Apartment in Bukit Bintang", price:"94", rating:"4.93"},
        {url: six, apartment: "Condo in Bukit Bintang", price:"109", rating:"4.91"},
        {url: seven, apartment: "Room in Bukit Bintang", price:"45", rating:"4.93"},
        {url: eight, apartment: "Condo in Setiawangsa", price:"75", rating:"4.91"},
        {url: nine, apartment:"Apartment in Bukit Bintang", price:"72", rating:"4.90"},
        {url: ten, apartment:"Apartment in Kampung", price:"229", rating:"4.97"},
        {url: it6, apartment: "Apartment in Bukit Bintang", price:"74", rating:"4.82"}


    ]

    return(
        <main className="pl-32 pr-32 pt-5 pb-4 flex flex-col justify-between items-center bg-[#FFFFFF] ">
            
            <Container name="Popular Homes in Islamabad" data = {oldProducts}/>
            <Container name="Available in Rawalpindi this weekend" data={newproducts}/>
            <Container name="Stay in Karachi" data={karachiflats}/>
            <Container name="Available in Nathia Gali this weekend" data={nathiagali}/>
            <Container name="Homes in Murree" data = {murree}/>
            <Container name="Available next month in London" data={london}/>
            <Container name="Checkout Homes in Kaula Lumpur" data={kaulalumpur}/>
        </main>
    )
}

export default Main;