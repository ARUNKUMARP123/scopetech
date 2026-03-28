import React from "react";
const isLoading = true;
const IsLoading = () => {
  return (
    <div>
       {/* {
        (isLoading) ?
      (<h1 className="loading">Loading...</h1>):
      (<h1 className="display">Welcome.</h1>)
       }  */}

       {
        (isLoading) && <h1>Welcome</h1>
       }

       
    </div>
  
  );
};

export default IsLoading;
