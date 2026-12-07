import axios from "axios"

export const dummy = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 8000,
  headers: { Accept: "application/json" },
})

export const isCancel = axios.isCancel

// One place that turns any Axios error into a readable message
export function getErrorMessage(error) {
  if (error.response) return `Server error (${error.response.status}). Please try again.`
  if (error.request) return "No response from the server. Check your connection and try again."
  return `Something went wrong: ${error.message}`
}

