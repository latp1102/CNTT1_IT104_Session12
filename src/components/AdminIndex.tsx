import { Header } from "./Header"
import { Main } from "./Main"
import { Menu } from "./Menu"
import { Footer } from "./Footer"
import '../AdminIndex.css'
export default function AdminIndex() {
  return (
    <div className="admin-container">
      <Header />
      <div className="content">
        <Menu />
        <Main />
      </div>
      <Footer />
    </div>
  )
}
