import { useState } from 'react'
import './App.css'

{/* The Task is to pass "user" object from 
  TOP to BUT 
  with piece line by line by the instruction */}

{/* Display user name and user role*/}

const AuthorInfo = ({user}) => {
  return (
    <div>
      <h2>UserName: {user.name}</h2> <h3>UserRole: {user.role}</h3>
    </div>
  );
};

const PostHeader = ({user}) => <AuthorInfo user={user} />;
const PostItem  =({user}) => <PostHeader user ={user} />;
const FeedList  =({user}) => <PostItem user ={user} />;

function App() {
  const [user] = useState({name: " 'RONAN' the best", role:"Admin"});
  return<FeedList user ={user} />;
}

export default App
