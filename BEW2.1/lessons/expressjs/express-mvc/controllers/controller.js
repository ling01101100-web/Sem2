exports.homePage = (req, res) => {
  res.send("Welcome to the Home Page");
};
exports.aboutPage = (req, res) => {
  res.send("Welcome to the About Page");
};

// Terminologies
// exports -> exports the singular funciton
// exports.*functionName* -> *functionName* server as the name of the function
