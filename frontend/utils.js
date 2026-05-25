import axios from "axios";

const baseUrl = "http://localhost:8000"

export const getCategories = async (setCategories) => {
    const resp = await axios.get(baseUrl+"/api/categories")
    setCategories(resp.data)
}

export const getFoodsByCateg = async (setFoods,categId) => {
    const resp = await axios.get(baseUrl+"/api/foodsbycateg/"+categId)
    setFoods(resp.data)
}

export const getFoodsBySearch = async (setFoods,searchedWord) => {
    const resp = await axios.get(baseUrl+"/api/foodsbysearch/"+searchedWord)
    setFoods(resp.data)
}