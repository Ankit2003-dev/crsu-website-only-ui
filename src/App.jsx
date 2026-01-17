import React from 'react'
import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'






const App = () => {
  const users = [
{
  img: 'https://cambridgeskill.com/images/univ/crs1.jpg',
  intro: 'Entry gate of University'
},
{
  img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsKoUVWT-lTzZgHwTdr8KelajCk0F5XZDeXw&s',
  intro : 'Campus of University'
},
{
  img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp83L0_txaDWOwdspt7h4ssNY-ivAXizmDnA&s',
  intro : 'TB-2 Building'
},
{
  img: 'https://i.ytimg.com/vi/3prSNo9-u_Q/mqdefault.jpg',
  intro : 'campus',
}


]
  return (
   
   <>
   <Section1 users={users}  />
   <Section2/>

   
   
   </>
    
    
  
  )
}

export default App