const baseURL = "https://chat-app-assets.vercel.app";

const assets = {
    avatar_icon: `${baseURL}/avatar_icon.png`,
    gallery_icon: `${baseURL}/gallery_icon.svg`,
    help_icon: `${baseURL}/help_icon.png`,
    logo_big: `${baseURL}/logo_big.svg`,
    logo_icon: `${baseURL}/logo_icon.svg`,
    logo: `${baseURL}/logo.png`,
    search_icon: `${baseURL}/search_icon.png`,
    send_button: `${baseURL}/send_button.svg`,
    menu_icon: `${baseURL}/menu_icon.png`,
    arrow_icon: `${baseURL}/arrow_icon.png`,
    code: `${baseURL}/code.svg`,
    bgImage: `${baseURL}/bgImage.svg`,
    profile_martin: `${baseURL}/profile_martin.png`
};

export default assets;

// Dummy images
export const imagesDummyData = [
    `${baseURL}/pic1.png`,
    `${baseURL}/pic2.png`,
    `${baseURL}/pic3.png`,
    `${baseURL}/pic4.png`,
    `${baseURL}/pic1.png`,
    `${baseURL}/pic2.png`
];

// Dummy users
export const userDummyData = [
    {
        "_id": "680f50aaf10f3cd28382ecf2",
        "email": "test1@greatstack.dev",
        "fullName": "Alison Martin",
        "profilePic": `${baseURL}/profile_alison.png`,
        "bio": "Hi Everyone, I am Using QuickChat",
    },
    {
        "_id": "680f50e4f10f3cd28382ecf9",
        "email": "test2@greatstack.dev",
        "fullName": "Martin Johnson",
        "profilePic": `${baseURL}/profile_martin.png`,
        "bio": "Hi Everyone, I am Using QuickChat",
    },
    {
        "_id": "680f510af10f3cd28382ed01",
        "email": "test3@greatstack.dev",
        "fullName": "Enrique Martinez",
        "profilePic": `${baseURL}/profile_enrique.png`,
        "bio": "Hi Everyone, I am Using QuickChat",
    },
    {
        "_id": "680f5137f10f3cd28382ed10",
        "email": "test4@greatstack.dev",
        "fullName": "Marco Jones",
        "profilePic": `${baseURL}/profile_marco.png`,
        "bio": "Hi Everyone, I am Using QuickChat",
    },
    {
        "_id": "680f516cf10f3cd28382ed11",
        "email": "test5@greatstack.dev",
        "fullName": "Richard Smith",
        "profilePic": `${baseURL}/profile_richard.png`,
        "bio": "Hi Everyone, I am Using QuickChat",
    }
];

// Dummy messages
export const messagesDummyData = [
    {
        "_id": "680f571ff10f3cd28382f094",
        "senderId": "680f5116f10f3cd28382ed02",
        "receiverId": "680f50e4f10f3cd28382ecf9",
        "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        "seen": true,
        "createdAt": "2025-04-28T10:23:27.844Z",
    },
    {
        "_id": "680f573cf10f3cd28382f0c0",
        "senderId": "680f50e4f10f3cd28382ecf9",
        "receiverId": "680f5116f10f3cd28382ed02",
        "image": `${baseURL}/img1.jpg`,
        "seen": true,
        "createdAt": "2025-04-28T10:23:56.265Z",
    },
    {
        "_id": "680f5745f10f3cd28382f0c5",
        "senderId": "680f5116f10f3cd28382ed02",
        "receiverId": "680f50e4f10f3cd28382ecf9",
        "image": `${baseURL}/img2.jpg`,
        "seen": true,
        "createdAt": "2025-04-28T10:24:05.164Z",
    },
];
