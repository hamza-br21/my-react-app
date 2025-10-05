import Header  from './Header.jsx';
import Footer from './Footer.jsx';
import Food from './Food.jsx';
import Card from './Card.jsx';
import Button from './Button/Button.jsx'
import Student from './Student.jsx'; 

import student_image1 from './assets/student.png';
import student_image2 from './assets/student2.png';
import student_image3 from './assets/student3.png';

function App() {
  
  return (
    <div>
      <Header />
      <Food />
      <div className='cards'>
      <Card />
      <Card />
      <Card />
      <Card />
      </div>
      <Button />
      <hr />

      <div className='students'>
        <Student name="John Doe" description = " data student" age = {15}  image = {student_image1}/>
        <Student name="Jane Smith" description = " computer sience student"  age = {23} image = {student_image2}/>
        <Student name="Alice Johnson"description = " IA student" age = {18} image = {student_image3}/>
        </div>

      <Footer />
    </div>
    
  );
}

export default App;
