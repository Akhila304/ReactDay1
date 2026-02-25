import { useState } from 'react'
import Student from './Student'
import Multiplication from './Multiplication'
import Button from './Button'
import Message from './Message';
import Welcome from './Class';
import Counter from './Counter';
import Counter1 from './Counter1';
import Greet from './Greet';
import UserCard from './UserCard';
import Child from './Child';
import Login from './Login';
import Role from './Role';
import Ternery from './Ternary';
import Dashboard from './Dashboard';



function App() {
  const showMessage =()=>{
    alert("Hello from parent component");
  }

  return (
  <>{/*
  <Student/>
  <Multiplication/>
  <Button/>
  <Message/> */}
 {/* <Welcome/>
 <Counter/>
 <Counter1/>*/}
 <Greet name=" abc"/> 
 <Greet name=" xyz"/>
 <UserCard name="anagha" age={24} city="manglore"/>
 <UserCard name="akhila" age={24} city="puttur"/>
 <Child message={showMessage}/>
 <Login/>
 <Role/>
 <Ternery/>
 <Dashboard/>

  </>
  );
}

export default App
