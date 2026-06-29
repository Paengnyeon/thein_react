function MyList() {
  const data = [1, 2, 3, 4, 5];
  
  return (
    <>
        <div>
            <hr></hr>
            <h1>MyList</h1>

        </div>
      <ul>
        {
        data.map((number, index) =>
          <li key={index}>Listitem {number}</li>)
        }
      </ul>
    </>
  );
};

export default MyList;
