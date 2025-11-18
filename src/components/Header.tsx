import NavBar from "./NavBar"

const Header = () => {
  return (
    <header id="header"> {/* IDENTIFICA */}
      <div className="header_wrapper"> {/* DELIMITA */}
        <div className="flex justify-between p-6"> {/* ESTRUCTURA */}
          <div>
            <a href="/">
              <img className="w-20" src="/logo.svg" alt="logo" />
            </a>
          </div>
          <NavBar />
        </div>
      </div>
    </header>
  )
}

export default Header