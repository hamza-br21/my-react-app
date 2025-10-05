import profilepic from './assets/pal.jpg';
function Card(){

    return (
        <div className="card">
           <img  className = "card-image" src={profilepic} alt="hamza_pic" />
              <h2>Hamza Berchil</h2>
              <p> i'am 23 years old student in ensah school</p>

        </div>
    );
}

export default Card;