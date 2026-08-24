import { useContext, useEffect } from 'react'
import { CiLight } from 'react-icons/ci'
import { FaMoon } from 'react-icons/fa6'
import { ThemeContext } from '../ContextAPI/ThemeContext'

const ThemeComp = () => {
  const { storedValue, setStoredValue } = useContext(ThemeContext)

  useEffect(() => {

    if (storedValue === "dark") {
      document.documentElement.setAttribute("data-theme", storedValue)
    } else {
      document.documentElement.setAttribute("data-theme", storedValue)
    }

  }, [storedValue])
  return (
    <section className='flex items-center w-fit h-auto text-[1.4em]'>
      {storedValue === "dark" ? (
        <div
          onClick={() => setStoredValue("")}
          className='px-2 py-[7px] rounded-md cursor-pointer'>
          <CiLight />
        </div>
      )
        :
        (
          <div
            onClick={() => setStoredValue("dark")}
            className='px-2 py-[7px] rounded-md cursor-pointer'>
            <FaMoon className='text-[#FACC15] rotate-[-30deg]' />
          </div>
        )
      }
    </section>
  )
}

export default ThemeComp