// let firstName = ["bilal", "Alia", "Yahea", "Masa", "Ahmad", "Roaa", "Taha", "Nour ", "Esraa", "Yazan",
//     "mahmoud ", "Emad ", "Rawan ", "nasrallah ", "Khoder ", "Ibrahim ", "Khoudr ", "Mahmoud ", "Sidra"
// ];

// let lastName = ["daadaa", "Al-Gazawi", "Zedan", "Alshamali", "Adi", "Dada", "alkam", "Issa", "Hindauoi", "Kassar",
//     "Al Zenbarakji", "hammoud", "Albinni", "Alhalabi", "abo sfeir", "Al-Hamwi", "Haji", "Ibrahim", "ataya"
// ];

// let fullName = `${firstName[18]} ${lastName[13]}`;
// console.log(fullName);
//--------------------------------------------------------------------------------------------------------------
let firstName = ["bilal", "Alia", "Yahea", "Masa", "Ahmad", "Roaa", "Taha", "Nour ", "Esraa", "Yazan",
    "mahmoud ", "Emad ", "Rawan ", "nasrallah ", "Khoder ", "Ibrahim ", "Khoudr ", "Mahmoud ", "Sidra"
];

let lastName = ["daadaa", "Al-Gazawi", "Zedan", "Alshamali", "Adi", "Dada", "alkam", "Issa", "Hindauoi", "Kassar",
    "Al Zenbarakji", "hammoud", "Albinni", "Alhalabi", "abo sfeir", "Al-Hamwi", "Haji", "Ibrahim", "ataya"
];


let first = firstName.find(name => name.trim().toLowerCase() === "sidra".toLowerCase());
let last = lastName.find(name => name.trim().toLowerCase() === "alhalabi".toLowerCase());

if (first && last) {
    console.log(`${first} ${last}`);
} else {
    console.log("الاسم غير موجود");
}