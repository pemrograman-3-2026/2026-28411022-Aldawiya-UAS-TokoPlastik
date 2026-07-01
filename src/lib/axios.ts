import axios from "axios";

export const baseURL  = 'http://localhost:3200'

export const api = axios.create({
    baseURL
})