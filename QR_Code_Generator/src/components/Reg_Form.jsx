import React, { useState } from "react";

export const Reg_Form = () => {
  const [user, setUser] = useState({
    name: "Arunkumar",
    age: 28,
    gender: "Male",
    isMarried: true,
    country: "India",
    bio:"Write something about your-self",
  });

  function HandleChange(e) {
    const name = e.target.name;
    // console.log(e.target.checked);
    const value =
      e.target.type == "checkbox" ? e.target.checked : e.target.value;
    setUser({ ...user, [name]: value });
  }
  return (
    <>
      <table>
        <tbody>
          <tr>
            <td>Name</td>
            <td>{user.name}</td>
          </tr>
          <tr>
            <td>Age</td>
            <td>{user.age}</td>
          </tr>
          <tr>
            <td>Gender</td>
            <td>{user.gender}</td>
          </tr>
          <tr>
            <td>Marital Status</td>
            <td>{user.isMarried ? "Married" : "Not-Married"}</td>
          </tr>
          <tr>
            <td>Country</td>
            <td>{user.country}</td>
          </tr>
           <tr>
            <td>Bio</td>
            <td>{user.bio}</td>
          </tr>
        </tbody>
      </table>
      <form action="">
        <input
          type="text"
          placeholder="Full Name"
          value={user.name}
          onChange={HandleChange}
          name="name"
        />
        <input
          type="number"
          placeholder="Age"
          value={user.age}
          onChange={HandleChange}
          name="age"
        />
        <div>
          <label htmlFor="male">
            <input
              type="radio"
              name="gender"
              id="male"
              checked={user.gender == "Male"}
              value="Male"
              onChange={HandleChange}
            />
            Male
          </label>
          <label htmlFor="female">
            <input
              type="radio"
              name="gender"
              id="female"
              checked={user.gender == "Female"}
              value="Female"
              onChange={HandleChange}
            />
            Female
          </label>
        </div>
        <label htmlFor="isMarried">
          <input
            type="checkbox"
            id="isMarried"
            checked={user.isMarried}
            onChange={HandleChange}
            name="isMarried"
          />
          IsMarried
        </label>
        <div className="select-div">
          <label htmlFor="country">Select Country:</label>
          <select name="country" id="country" value={user.country} onChange={HandleChange}>
            <option value="India">India</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>
          </select>
        </div>
        <textarea name="bio" id="bio" cols='30' rows="5" placeholder="Write about you" value={user.bio} onChange={HandleChange}></textarea>
      </form>
    </>
  );
};
