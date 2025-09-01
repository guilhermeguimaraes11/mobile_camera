import axios from "axios";

const api = axios.create({
    baseURL: "https://io.adafruit.com/api/v2/guilhermeguimaraes11/feeds/",
    headers:{
        accept: "application/json",
        "Content-Type": "application/json",
        "X-AIO-Key": "aio_TbxV52gb1idZZ6GdqfMtX9nVHCJd",
    },
});

const sheets = {
    toggleLED:(stateLED) => api.post("botaoled/data", stateLED),
};

export default sheets;