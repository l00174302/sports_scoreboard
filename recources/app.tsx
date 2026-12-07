import { useState } from "react";
import reactLogo from "./assets/react.svg";
import "./App.css";

// Install: 
//      npm install react-router-dom@5.3.4
//      npm i --save-dev @types/react-router-dom
// Don't install newest version 6.  A bit more complex and different.
// https://www.npmjs.com/package/react-router-dom/v/5.3.4

import { BrowserRouter, Switch, Route } from "react-router-dom";
import Nav from "./Nav";
import Home from "./Home";
import About from "./About";
import Contacts from "./Contacts";
import ContactDetails from "./ContactDetails";
import PageNotFound from "./PageNotFound";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <div className="App">
        <Nav />
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/about" component={About} />
          <Route path="/contacts" component={Contacts} />
          <Route path="/contactDetails/:id" component={ContactDetails} />
          <Route path="*" component={PageNotFound} /> 
        </Switch>
      </div>
    </BrowserRouter>
  );
}

export default App;
