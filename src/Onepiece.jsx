

//const Onepiece = () => {}

function Onepiece(props) {
  return (
    <div className="onepiece-card"> 
     <img className="onepiece-image" src={props.image} alt="onepiece_pic" />
       <h3>DEAD OR ALIVE</h3>
     <h2 class="name" >{props.name}</h2> 
     <h3 class="role" >{props.role}</h3>
      <div class="bounty-badge">
         <span class="bounty-amount">{props.bounty}</span>
      </div>    
    <p class="description" >{props.description}</p>

    </div>   
     );    

}
export default Onepiece;