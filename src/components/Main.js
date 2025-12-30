import './Main.css';
import { useEffect, useState } from 'react';
import { db } from './firebase/connect';
import{ref,push,set,onValue,remove,update} from "firebase/database";
export default function Main() {

    const [name,setName]=useState("");
    const [age,setAge]=useState("");
    const [dept,setDept]=useState("");
    const [list,setList]=useState([]);
    const [error,setError]=useState({name:"",age:"",dept:""});
    const [editingIndex,setEditingIndex]=useState(null);

    const regex ={
        name:/^[a-zA-Z ]{2,}$/,
        age:/^[0-9]{1,3}$/,
        dept:/^[a-zA-Z ]{2,}$/
    };

    useEffect(() => {
    const todoRef = ref(db, "todos");
    onValue(todoRef, (snapshot) => {
        const data = snapshot.val();
        const todoList = data
            ? Object.entries(data).map(([id, value]) => ({ id, ...value }))
            : [];
        setList(todoList);
    });
}, []);

    

    function validate(id,value){

        if(id==="age"){
            const agenum=Number(value);

            if(agenum>=0 && agenum<=100){
                setError(prev=>({...prev,age:""}));
                return true;
            }
            else{
                setError(prev=>({...prev,age:"Age must be 0 to 100"}));
                return false;
            }
        }

        if(regex[id].test(value)){
            setError(prev=>({...prev,[id]:""}));
            return true;
        }
        else{
            setError(prev=>({...prev,[id]:`Please Enter atleast 2 char and not no's`}));
            return false;
        }
    }

    const isValid=name&&age&&dept&&!error.name&&!error.age&&!error.dept;

    function add(){
        const todoRef = ref(db,"todos");
        const newTodoRef=push(todoRef);
        set(newTodoRef,{name,age,dept});

        setName("");
        setAge("");
        setDept("");

    }
    function del(id) {
        remove(ref(db,"todos/"+id));
    }

    function editItem(item){
        setName(item.name);
        setAge(item.age);
        setDept(item.dept);
        setEditingIndex(item.id);
    }

    function saveUpdate(){
        const todoRef=ref(db,"todos/"+editingIndex);
        update(todoRef,{name,age,dept});
        setName("");
        setAge("");
        setDept("");

        setEditingIndex(null);
    }
    return (
        <>
            <h1 id='header'>TODO_CRUD_OPERATIONS</h1>
            <div id='main'>
                <div>
                    <label htmlFor='name'>Enter your name</label><br />
                    <input type='text' id="name"value={name} onChange={(e)=>{setName(e.target.value);validate("name",e.target.value)}} /><br />
                    <span style={{ color: "red",fontSize:"12px" }}>{error.name}</span><br /><br />
                </div>
                <div>
                    <label htmlFor='age'>Enter your age</label><br />
                    <input type='number' id="age" value={age} onChange={(e)=>{setAge(e.target.value);validate("age",e.target.value)}} /><br />
                    <span style={{ color: "red",fontSize:"12px" }}>{error.age}</span><br /><br />
                </div>
                <div>
                    <label htmlFor='dept'>Enter your Department</label><br />
                    <input type='text' id="dept" value={dept} onChange={(e)=>{setDept(e.target.value); validate("dept",e.target.value)}} /><br />
                    <span style={{ color: "red",fontSize:"12px" }}>{error.dept}</span><br /><br />
                </div>

                <button  id='add' disabled={!isValid} onClick={editingIndex!==null?saveUpdate:add} >{editingIndex!==null?"Update":"Add"}</button>
            </div>
            <div id='list'>
                <table id='table'>
                    <thead>
                        <tr className='row'>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Department</th>
                            <th>Delete</th>
                            <th>Edit</th>
                        </tr>
                    </thead>
                    <tbody>
                        {list.map((item,index)=>(
                            <tr key={item.id} className='row' id='row1'>
                                <td>{item.name}</td>
                                <td>{item.age}</td>
                                <td>{item.dept}</td>
                                <td><button id='del' onClick={()=>del(item.id)}>Delete</button></td>
                                <td><button onClick={()=>editItem(item)} id='upd'>Update</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>

        </>
    );
}


