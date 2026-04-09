import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Hooksrules } from './Hooksrules'
import Counter from './Counter'
import UseeffectCounter from './UseeffectCounter'
import UserefComponent from './UserefComponent'
import { UsememoComponent } from './UsememoComponent'
import ParentComponent from './UsecallbackComponent'
import { ToggleButton } from './Togglebuttton'
import { UserList } from './Apifetch'
import Loadingstate from './Loadingstate'
import ApiError from './ApiError'
import Asyncawait from './Asysnawait'
import AxiosComponent from './AxiosComponent'
import  TimerCounter  from './Cleanuptimer'
import SearchComponent from './Abortcontroller'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* 1 */}
         {/* <Hooksrules /> */}
   {/* 2 */}
          {/* <Counter /> */}

          {/* 3 */}
            {/* <UseeffectCounter />   */}

             {/* 4 */}
                {/* <UserefComponent />  */}

                {/* 5 */}
                {/* <UsememoComponent />  */}

                {/* 6 */}
                 {/* <ParentComponent />  */}

                 {/* 7 */}
                  {/* <ToggleButton />  */}

                  {/* 8 */}

                    {/* <UserList />    */}

                    {/* 9 */}
                    {/* <Loadingstate />   */}

                    {/* 10 */}
                    {/* <ApiError />   */}

                    {/* 11 */}
                    {/* <AxiosComponent />  */}

                    {/* 12 */}
                     {/* <Asyncawait />  */}

                     {/* 13 */}
                     {/* <TimerCounter />  */}

                     {/* 14 */}
                     {/* <SearchComponent />  */}
    </>
  )
}

export default App
