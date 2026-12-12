import { act, useReducer } from "react";
import "./styles.css";

export default function App() {

let products = [
  {id:1, name:"Laptop", price:50000, quantity:2, Total:this.price * this.quantity},
  {id:2, name:"HeadPhone", price:3000, quantity:1, Total:this.price * this.quantity},
  {id:3, name:"Watch", price:500, quantity:1, Total:this.price * this.quantity}
]


const reducer = (state, action) => {

    if(action.type === 'INC_QNT'){
      return state.map((pro)=> pro.id === action.id ? {...pro, quantity:pro.quantity + 1} : pro)
    }
    else if(action.type === "DEC_QNT"){
      return state.map((pro)=>
        pro.id === action.id  && pro.quantity > 0 ? {...pro, quantity:pro.quantity - 1}:pro
      )
    }
    else if(action.type === "DEL_ALL"){
      return [ ...state.splice(0, 3)]
    }

}

const [state, dispatch] = useReducer(reducer, products);

const TotalItems = state.reduce((acc, item)=>{
  return acc + item.quantity;
}, 0)

const Totalprice  = state.reduce((acc, item)=>{

  let total = item.quantity * item.price;

  return acc + total;
}, 0)

  return (
    <div className="App">
      <h1>Shopping card manager</h1>


      
      <div className="container">

      {/* ------------------card------------------------------------- */}



      {state.map((product)=>
    
      (
        
        <div className="card">
          <p>{product.name}</p>
        <p>quantity:{product.quantity}</p>
        <button onClick={()=>dispatch({type:"INC_QNT", id:product.id})}>Inc</button>
        <button onClick={ ()=> dispatch({type:"DEC_QNT" ,id:product.id})}>DEC</button>
        <p>Total:{product.quantity * product.price}</p>
        
      </div>
      ))}

      <div>
        <button onClick={()=>dispatch({type:"DEL_ALL"})}>Delete all</button>
        <p>Totol number of Items: {TotalItems}</p>
        <p>Total Product Price: {Totalprice}</p>
      </div>
      
      

      {/* ==========================================================*/}
   
      </div>
    </div>
  );
}
