import { useContext } from 'react'
import MyContext from '../State-management/MyContext'

const Child = (prop) => {
    // const value = useContext(MyContext)
    const {name, setName} = useContext(MyContext)
  return (
    <>
    <div>Child</div>
    <p>{prop.name}</p>
    {/* <p>{value.peru}</p> */}
    <p>{name}</p>
    <button onClick={() => setName("Koushik")}>change name to koushik</button>
    <button onClick={() => setName("Sai")}>change name to Sai again</button>
    </>
  )
}

export default Child
// --------------USING USEREDUCER FOR READ AND WRITE------------------

// import { useContext } from 'react'
// import MyContext from '../State-management/MyContext'

// const Child = () => {
//   const { state, dispatch } = useContext(MyContext)

//   return (
//     <>
//       <div>Child</div>
//       <p>{state.name}</p>
//       <button onClick={() => dispatch({ type: 'CHANGE_NAME', payload: 'Koushik' })}>
//         Change name to Koushik
//       </button>
//       <button onClick={() => dispatch({ type: 'CHANGE_NAME', payload: 'Sai' })}>
//         Change name to Sai again
//       </button>
//     </>
//   )
// }

// export default Child
