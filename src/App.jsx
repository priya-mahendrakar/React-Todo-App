import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';


function App() {
 //input todos
  const [todo,setTodo] =  useState("")
  //array to hold todos
  const [todos,setTodos] = useState([])

   //do save the content in local storage even after refreshingg the page
   const saveToLStorage = (updatedTodos)=>{
    localStorage.setItem("todos", JSON.stringify(updatedTodos))
  }
  
 
  useEffect(() => {
    let todostring = localStorage.getItem("todos")
    if(todostring){
    let todos = JSON.parse(localStorage.getItem("todos"))
    setTodos(todos)
    }
  }, [])
  
 
  
  
  const handleAdd = () => {
    let newTodos = [...todos, { id: uuidv4(), todo, isCompleted: false }]
    setTodos(newTodos)
    setTodo("")
    saveToLStorage(newTodos)
  }
  
 const handleDelete =(e,id)=>{
  let index = todos.findIndex(item=>{
    return item.id === id;
  })
  let newTodos = todos.filter(item=>{
    return item.id !== id;
  })
  setTodos(newTodos)  
  saveToLStorage(newTodos)
}

  const handleEdit =(e,id)=>{
       let t = todos.filter(item=>{
        return item.id === id;
       })
       setTodo(t[0].todo)

       //basically delete functions
       let index = todos.findIndex(item=>{
        return item.id === id;
      })
      let newTodos = todos.filter(item=>{
        return item.id !== id;
      })
      setTodos(newTodos)  
      saveToLStorage(newTodos)
  }





  const handleChange =(e)=>{
    setTodo(e.target.value)
 }

 //This function helps toggle the check box means if task is done then it is overlined
 const handelCheckbox=(e)=>{
      let id= e.target.name;
      let index = todos.findIndex(item=>{
        return item.id == id;
      })
      let newTodos = [...todos];
      newTodos[index].isCompleted = !newTodos[index].isCompleted
      setTodos(newTodos)
      saveToLStorage(newTodos)
 }

  return (
    <>
      <Navbar/>
    <div className="container mx-auto bg-violet-200 my-5 rounded-xl p-3 min-h-[80vh]">
      <div className="Add Todo">

        <h2 className="text-l font-bold">Add a Todo</h2>
        <input onChange={handleChange} value={todo} className='w-1/2 my-3 border-2 rounded-sm bg-amber-50' type="text" />
        <button onClick={handleAdd} className='bg-violet-800 hover:bg-violet-950 font-bold text-white p-2 py-0.5 rounded-md mx-6' >Add</button>
      </div>  
        <h2 className='text-l font-bold'>your Todos</h2>

        <div className="todos">
          {todos.length ===0 && <div className='m-4'>No Todos to display</div>}

         {todos.map(item=>{

        return  <div key={item.id} className="todo flex w-1/2 justify-between my-2">
          <div className='flex gap-5'>
           <input onChange={handelCheckbox} name ={item.id} type="checkbox" checked={item.isCompleted}  id="" />
            <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
          </div>

            <div className="buttons flex h-full">
              <button onClick={(e)=>{handleEdit(e,item.id)}} className='bg-violet-800 hover:bg-violet-950 font-bold text-white p-2 py-1 rounded-md mx-1'>Edit</button>
              
              <button onClick={(e)=>{handleDelete(e,item.id)}}className='bg-violet-800 hover:bg-violet-950 font-bold text-white p-2 py-1 rounded-md mx-1'>delete</button>
              </div>
          </div>
          })}
        </div>
      
    </div>
    </>
  )
}

export default App
