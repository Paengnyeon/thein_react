import Car from './Car.jsx';
import Car2 from './Car2.jsx';


function Garage() {
    return (
        <div>
      
            <Car brand ="Ford"/>
            <Car brand ="BMW"/>
            <Car brand ="르노"/>
            <Car brand ="KIA"/>
            <Car2 year='1969' brand="Ford" model="Mustang" color="red" colorClass="red-car" wheel="sport" />
            <Car2 year='2024' brand="BMW" model="B2222" color="yellow" colorClass="yellow-car" wheel="premium" />
            <Car2 year='2023' brand="르노" model="XM3" color="green" colorClass="green-car" wheel="standard" />
            <Car2 year='2025' brand="기아" model="kia" color="purple" colorClass="purple-car" wheel="black" />
            
        </div>
    );
}

export default Garage;
