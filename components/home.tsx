// "use client"
// import React, {useEffect} from 'react'

// // TypeScript code

// export default function home() {

//     useEffect(()=> {

    
// const items = document.querySelector<HTMLInputElement>("#item");
// const toDoBox = document.getElementById("to-do-box");

// if (items && toDoBox) {
//   items.addEventListener("keyup", function (event: KeyboardEvent) {
//     if (event.key === "Enter") {
//       addToDo((this as HTMLInputElement).value);
//       (this as HTMLInputElement).value = "";
//     }
//   });

//   const addToDo = (item: string): void => {
//     const listItems = document.createElement("li");
//     listItems.innerHTML = `
//       ${item}
//       <i class="fas fa-times"></i>
//     `;

//     listItems.addEventListener("click", function () {
//       this.classList.toggle("done");
//     });

//     const removeIcon = listItems.querySelector("i");
//     if (removeIcon) {
//       removeIcon.addEventListener("click", function () {
//         listItems.remove();
//       });
//     }

//     toDoBox.appendChild(listItems);
//   };
// }

// },[])

//   return (
//     <div className='main'>
//     <div className="box">
//     <input type="text" id="item" placeholder="Write something here..." />
//     <ul id="to-do-box">
    
    
//   </ul>
// </div>
//  </div>

    
//   )
// }
