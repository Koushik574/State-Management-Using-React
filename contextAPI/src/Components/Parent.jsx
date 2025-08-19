import { useState } from 'react'
import MyContext from '../State-management/MyContext'
import Child from './Child'

const Parent = () => {

    // const peru = "Sai"
    const [name, setName] = useState("Sai")

  return (
    <>
        <div>STATE MANAGEMENT USING CONTEXT API</div>
        <div>Parent</div>
        {/* normal prop passing */}
        {/* <Child name="Sai"/> */}

        {/* providing the prop not as a parent */}
        {/* <MyContext.Provider value={{peru}}> */}


        {/* with read and write access */}
        <MyContext.Provider value={{name, setName}}>
            <Child/>
        </MyContext.Provider>
    </>

  )
}

export default Parent
// --------------USING USEREDUCER FOR READ AND WRITE------------------

// import { useReducer } from 'react'
// import MyContext from '../State-management/MyContext'
// import Child from './Child'

// // Reducer logic — handles all "write" operations
// const reducer = (state, action) => {
//   switch (action.type) {
//     case 'CHANGE_NAME':
//       return { ...state, name: action.payload }
//     default:
//       return state
//   }
// }

// // Initial state
// const initialState = {
//   name: 'Sai'
// }

// const Parent = () => {
//   const [state, dispatch] = useReducer(reducer, initialState)

//   return (
//     <>
//       <div>Parent</div>
//       <MyContext.Provider value={{ state, dispatch }}>
//         <Child />
//       </MyContext.Provider>
//     </>
//   )
// }

// export default Parent
