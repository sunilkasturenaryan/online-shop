import AddToCart from "./AddToCart"
import { Link } from "react-router-dom"
const Header =()=>{
return (
  
  <header className="header">
  <div className="logo">Shop<span>Zone</span></div>

  <nav >
    <ul>
    <li><Link to="/">Home</Link></li>
    
    </ul>
  </nav>
<AddToCart/>
  
</header>
  
  

)

}

export default Header