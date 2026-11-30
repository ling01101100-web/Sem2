const LocalStorageExample = () => {
  const fruitsArray = ["apple", "banana", "coffee"];

  // Set item in local storage
  localStorage.setItem("username", "JohnDoe");
  localStorage.setItem("age", 55);
  localStorage.setItem("isMalaysian", true);

  localStorage.setItem("fruits", JSON.stringify(fruitsArray));

  // Try to get a non-existent item
  const nonExistenItem = localStorage.getItem("nonExistenKey");

  localStorage.removeItem("username");

  // Get item from local storage
  const username = localStorage.getItem("username");
  const age = localStorage.getItem("age");
  const isMalaysian = localStorage.getItem("isMalaysian");
  const storedFruits = localStorage.getItem("fruits");

  if (username !== null) {
    // Logic goes here if user is not logged in
  }

  console.log(username);
  const convertedIntoArrayFruits = JSON.parse(storedFruits);
  console.log(typeof convertedIntoArrayFruits);
  console.log(convertedIntoArrayFruits);

  return (
    <div>
      <ul>
        {convertedIntoArrayFruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
};

export default LocalStorageExample;
