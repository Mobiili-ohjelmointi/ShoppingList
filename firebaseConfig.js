import { initializeApp } from "firebase/app";

const firebaseConfig = {
    apiKey: "AIzaSyCypPSdc7DqzuqAT7jb5sNVbZYlla1lNrM",
    authDomain: "shoppinglist-efb34.firebaseapp.com",
    databaseURL: "https://shoppinglist-efb34-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "shoppinglist-efb34",
    storageBucket: "shoppinglist-efb34.firebasestorage.app",
    messagingSenderId: "279371663798",
    appId: "1:279371663798:web:4dec9e0e550793188bd917",
    measurementId: "G-TH95RMHLBF"
};

export const app = initializeApp(firebaseConfig);
