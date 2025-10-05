
const Food = () => {
    const food1 = "pizza"
    const food2 = "burger"
    const food3 = "tacous"
    const food4 = "salad";
    const foods = [food1, food2, food3, food4];

return (
  
    <ul>
        <h2>Food List</h2>
        {foods.map((food,index) => (
            <li key = {index}>{food}</li> 
        ))}
       
       {/*
       <li>{food1}</li>
        <li>{food2.toUpperCase()}</li>
        <li>{food3}</li>
        <li>{food4}</li>*/} 
        <hr />
    </ul>
);
}
export default Food;