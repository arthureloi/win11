// src/lib/pocketbaseClient.js
import PocketBase from "pocketbase";

const pb = new PocketBase("http://127.0.0.1:8090"); // substitua pela URL do seu PocketBase

export default pb;