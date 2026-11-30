const SessionStorageExample = () => {
  const fruitsArray = ["apple", "banana", "coffee"];

  // Set item in local storage
  sessionStorage.setItem("username", "JohnDoe");
  sessionStorage.setItem("age", 55);
  sessionStorage.setItem("isMalaysian", true);

  sessionStorage.setItem("fruits", JSON.stringify(fruitsArray));

  // Try to get a non-existent item
  const nonExistenItem = sessionStorage.getItem("nonExistenKey");

  sessionStorage.removeItem("username");

  // Get item from local storage
  const username = sessionStorage.getItem("username");
  const age = sessionStorage.getItem("age");
  const isMalaysian = sessionStorage.getItem("isMalaysian");
  const storedFruits = sessionStorage.getItem("fruits");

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

export default SessionStorageExample;
