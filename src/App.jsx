import "../src/App.css"
import { useState } from "react"
import QueueForm from "./components/QueueForm.jsx"
import QueueDisplay from "./components/QueueDisplay.jsx"
export default function App() {
  const [Queue,setQueue] = useState([]);
  const addToQueue = (customer) =>{
   // add Data to Queue
   setQueue([...Queue, {... customer, id: Date.now(), status: 'waiting' }]);
  }; 
  const updateStatus = (id, Newstatus) =>
    setQueue(Queue.map(customer => customer.id === id ? { ...customer, status: Newstatus } : customer));
   // change data in queue
  
  const removeFromQueue = (id) =>{
   // remove data from queue
   setQueue(Queue.filter(customer => customer.id !== id))
  };
  return (
    <div className="App">
      <header>
          <h1>Queue Management Application</h1>
          <p>Manage your customers efficiently</p>
      </header>
     <main className="main-layout">
  <QueueForm onAdd={addToQueue} />
  <QueueDisplay
    queue={Queue}
    onUpdateStatus={updateStatus}
    onRemove={removeFromQueue}
  />
</main>

    
    </div>
  )
}