// import React from 'react'

// const todos = ['Read Book', 'Play Tennis',
//     'Write Code', 'Go To Step IT'
// ]
// export default function Todo() {

//     const style={
//         backgroundColor:'deepskyblue',
//         padding:'20px',
//         border:'2px solid black',
//         width:'50%',
//         margin:'auto',
//         marginTop:'100px'
//     };


//     return (
//         <ul style={style}>
//             {
//                 todos.map((todo) => (
//                     <li>
//                         <label>
//                             {todo}
//                             <input type='checkbox' />
//                         </label>

//                     </li>
//                 ))
//             }
//         </ul>
//     )
// }


import React from 'react'

// const todos = [
//     { id: 'AA-1', content: 'Read Book', done: true },
//     { id: 'AA-2', content: 'Play Tennis', done: false },
//     { id: 'AA-3', content: 'Write Code', done: false },
//     { id: 'AA-4', content: 'Go To Step IT', done: true },
// ];
const todos=[];

export default function Todo() {

    // conditional rendering
    if (todos.length === 0) return <h1>No products exist</h1>;

    return (
        <ul >
            {
                todos.map((todo) => (
                    <li key={todo.id} style={{ backgroundColor: todo.done ? 'springgreen' : 'lightgray' }}>
                        <label>
                            {todo.content}
                            <input type='checkbox' checked={todo.done} />
                        </label>

                    </li>
                ))
            }
        </ul>
    )
}
