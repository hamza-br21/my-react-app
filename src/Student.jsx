

function Student (props){

    return (
        <div className="student">
            <img className="student-image" src={props.image} alt
                ="student_pic" />
            <h2>Name : {props.name}</h2> 
            <h3> Age : {props.age}</h3>      
            <p className="student-desc">description : {props.description}</p>
        </div>
    );

}

export default Student;