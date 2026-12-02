import walter1 from "../assets/walter-1.webp";
import walter2 from "../assets/walter-2.webp";

import voetbal1 from "../assets/voetbal-1.webp";
import voetbal2 from "../assets/voetbal-2.webp";
import voetbal3 from "../assets/voetbal-3.webp";

import flamingo1 from "../assets/flamingo-1.webp";
import flamingo2 from "../assets/flamingo-2.webp";
import flamingo3 from "../assets/flamingo-3.webp";

import kamiel1 from "../assets/kamiel-1.webp";
import kamiel2 from "../assets/kamiel-2.webp";
import kamiel3 from "../assets/kamiel-3.webp";
import kamiel4 from "../assets/kamiel-4.webp";
import kamiel5 from "../assets/kamiel-5.webp";
import kamiel6 from "../assets/kamiel-6.webp";

import maurice1 from "../assets/maurice-1.webp";
import maurice2 from "../assets/maurice-2.webp";
import maurice3 from "../assets/maurice-3.webp";

import fred1 from "../assets/fred-1.webp";
import fred2 from "../assets/fred-2.webp";
import fred3 from "../assets/fred-3.webp";
import fred4 from "../assets/fred-4.webp";
import fred5 from "../assets/fred-5.webp";

import clown1 from "../assets/clown-1.webp";
import clown2 from "../assets/clown-2.webp";
import clown3 from "../assets/clown-3.webp";
import clown4 from "../assets/clown-4.webp";
import clown5 from "../assets/clown-5.webp";
import clown6 from "../assets/clown-6.webp";

export type Springkasteel = {
    name: string;
    width: number;
    length: number;
    price: number;
    gallery: ImageMetadata[];
}

export const SPRINGKASTELEN = [
    {
        name: "Walter de worm",
        width: 3.5,
        length: 4.5,
        price: 95,
        gallery: [walter1, walter2]
    },
    {
        name: "Voetbal",
        width: 4,
        length: 5,
        price: 105,
        gallery: [voetbal1, voetbal2, voetbal3]
    },
    {
        name: "Lola de flamingo",
        width: 4,
        length: 5,
        price: 110,
        gallery: [flamingo1, flamingo2, flamingo3]
    },
    {
        name: "Fred de eend",
        width: 5,
        length: 5.5,
        price: 110,
        gallery: [fred1, fred2, fred3, fred4, fred5]
    },
    {
        name: "Kamiel de leeuw",
        width: 5,
        length: 5.5,
        price: 120,
        gallery: [kamiel1, kamiel2, kamiel3, kamiel4, kamiel5, kamiel6]
    },
    {
        name: "Maurice het nijlpaard",
        width: 6,
        length: 7,
        price: 125,
        gallery: [maurice1, maurice2, maurice3]
    },
    {
        name: "Tito de clown",
        width: 5,
        length: 5.5,
        price: 130,
        gallery: [clown1, clown2, clown3, clown4, clown5, clown6]
    }
]