import { createRoot } from 'react-dom/client'
import './index.css'
import RecipeCard from './components/Recipe.jsx';


createRoot(document.getElementById("root")).render(<Cards />);
function Cards(){
  return(
    <>
    <header className="mainhead">RECIPE MENU CARD</header>

    <div className="mainParent">
      <RecipeCard 
      Recipename="MASALA CAHI"
      prepTime = "Prep Time: 5 min | clock Time : 10 min"
      serving = "Servers: 2 peoples"
      difficulty = "Difficulty: Easy"
      type = "Type: Beverage"
      chefname = "Tea By AMAN"
      img="https://imgs.search.brave.com/UzYgn5NXhKNQ5PiKmQcjEINzx-HqIlpmcEUH70xXr44/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTI5/NzQ4MzM4OS9waG90/by9tYXNhbGEtdGVh/LWNoYWkuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPVB2LVFS/T1NTeXdOaF9xekhJ/SWpISmVKQjdPVDB1/anJLUXNTaVRnT21K/QXM9"/>

      <RecipeCard 
      Recipename="FILTER COFFEE"
      prepTime = "Prep Time: 5 min | clock Time : 15 min"
      serving = "Servers: 2 peoples"
      difficulty = "Difficulty: Easy"
      type = "Type: Beverage"
      chefname = "Tea By AMAN"
      img="https://imgs.search.brave.com/1gxLZPbrzxeWL5w_s0nyao2sPz_vpJ1hxW6jHMQUXfg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy9l/L2U0L0xhdHRlX2Fu/ZF9kYXJrX2NvZmZl/ZS5qcGc"/>

      <RecipeCard 
      Recipename="DOSA"
      prepTime = "Prep Time: 5 min | clock Time : 20 min"
      serving = "Servers: 2peoples"
      difficulty = "Difficulty: Easy"
      type = "Type: Beverage"
      chefname = "Tea By AMAN"
      img="https://imgs.search.brave.com/iqdBWpwEIy8xWe4YDxHTUiqM35v397gB9ZJXZt2UWgQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTIw/NjkzMjQ4L3Bob3Rv/L2Rvc2Etd2l0aC1z/YW1iYXItYW5kLWNo/dXRlbnktdWR1cGkt/a2FybmF0YWthLWlu/ZGlhLWFzaWEuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPUcz/QzI5N0FzUWtCUmdT/SV9tLWZCWnhXeXJW/NTluVjR5Rm5jUV9L/TmZxUWs9"/>

      <RecipeCard 
      Recipename="BRIYANI"
      prepTime ="Prep Time: 5 min | clock Time : 25 min"
      serving = "Servers: 2peoples"
      difficulty = "Difficulty: Easy"
      type = "Type: Beverage"
      chefname = "Tea By AMAN"
      img="https://imgs.search.brave.com/CYxS7Be9wOgpzvxQORlSVeCE9z0erxrRwfWBaLGpAz0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/Y3JlYXRlLnZpc3Rh/LmNvbS9hcGkvbWVk/aWEvc21hbGwvMzM5/NjkyMzcvc3RvY2st/cGhvdG8tbXV0dG9u/LWJpcnlhbmktd2l0/aC1zYWxhZC1lZ2c"/>

      <RecipeCard 
      Recipename="ROTI CURRY"
      prepTime = "Prep Time: 5 min | clock Time : 10 min"
      serving = "Servers: 2peoples"
      difficulty = "Difficulty: Easy"
      type = "Type: Beverage"
      chefname = "Tea By AMAN"
      img="https://imgs.search.brave.com/w8vvBq8N0DUkO--yAA-vipM6XH47XlYMEswqg4iRrx4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTAv/MTk1LzA4Mi9zbWFs/bC9jaGlja2VuLWN1/cnJ5LXNvdXAtd2l0/aC1yb3RpLXBob3Rv/LmpwZw"/>

      <RecipeCard 
      Recipename="GULAB JAMUN"
      prepTime = "Prep Time: 5 min | clock Time : 30 min"
      serving = "Servers: 2peoples"
      difficulty = "Difficulty: Easy"
      type = "Type: Beverage"
      chefname ="Tea By AMAN"
      img="https://imgs.search.brave.com/Z3V4XGHL8mpBKzUHBsKFVwEZPdF5k6tZ3rGHsX-f8MY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9ndWxh/Yi1qYW11bi1tYWRl/LWtob3ZhLW1haWRh/LWRvdWdoLXRvLXNt/YWxsLXNvZnQtYmFs/bHMtZGVlcC1mcmll/ZC10aGVuLXNvYWtl/ZC1hbGxvd2VkLXJl/bWFpbi10aGljay1z/dWdhci0xNTQ4OTg4/NDguanBn"/>

      <RecipeCard 
      Recipename="ICE CREAM"
      prepTime = "Prep Time: 5 min | clock Time : 40 min"
      serving = "Servers: 2peoples"
      difficulty = "Difficulty: Easy"
      type = "Type: Beverage"
      chefname ="Tea By AMAN"
      img="https://imgs.search.brave.com/N0DVCNLNVfzxGg5UEeIy_CFkWuh-441YLqgM83MxcWg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9zY29v/cHMtaWNlLWNyZWFt/LTE1ODUzNDA5Lmpw/Zw"/>

      <RecipeCard 
      Recipename="UPMA"
      prepTime ="Prep Time: 5 min | clock Time : 10 min"
      serving = "Servers: 2peoples"
      difficulty = "Difficulty: Easy"
      type = "Type: Beverage"
      chefname ="Tea By AMAN"
      img="https://imgs.search.brave.com/Nb5VxO7xrjNRdxi2GaMkXDCJZHk7TxiOY3w-6QnyZCY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA2LzkxLzk0LzM4/LzM2MF9GXzY5MTk0/MzgwMF9DRFN5ZGVC/ZEVrM2VOTW8xQ1BY/ckZuM2c2Tjc3QVBr/ei5qcGc"/>
    </div>
    </>
  )
}
