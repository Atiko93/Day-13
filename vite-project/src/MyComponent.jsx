import { useState } from "react";

function MyComponent() {
  const [name, setName] = useState(); 
  const [email, setEmail] = useState(); 
  const [chooseCountry, setChooseCountry] = useState(""); 
  const [chooseCity, setChooseCity] = useState(""); 
  const [gender, setGender] = useState(""); 
  const [dateofbirth, setDateofbirth] = useState(); 

  const changeName = () => {
    setName(event.target.value); 
  };

  return (
    <div>
      <h1>Hello!</h1>

      <input type="text" onChange={changeName} placeholder="Enter your name" />
      <p>Hello {name}</p>

      
      <input
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
      />
      <p>Your email: {email}</p>


    
      <select
        value={chooseCountry}
        onChange={(e) => setChooseCountry(e.target.value)}
      >
        <option value="">Select Country</option>
        <option value="Kazakhstan">Kazakhstan</option>
        <option value="USA">USA</option>
        <option value="Germany">Germany</option>
        <option value="Japan">Japan</option>
      </select>
      <p>Selected Country: {chooseCountry}</p>


      <input type="text"
      value={chooseCity}
      onChange={(e) => setChooseCity(e.target.value)} 
      placeholder="Write your city" />
      <p>Your city: {chooseCity}</p>

      
      
      <label>
        <input
          type="radio"
          value="Male"
          checked={gender === "Male"}
          onChange={(e) => setGender(e.target.value)}
        />
        Mele
      </label>

      <label>
        <input
          type="radio"
          value="Female"
          checked={gender === "Female"}
          onChange={(e) => setGender(e.target.value)}
        />
        Female
      </label>
      <p>Gender: {gender}</p>

      <input
        type="date"
        onChange={(e) => setDateofbirth(e.target.value)}
        value={dateofbirth}
      />
      <p>Date of Birth: {dateofbirth}</p>
    </div>
  );
}

export default MyComponent;
