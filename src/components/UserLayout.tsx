import { HeaderLay } from './HeaderLay'
import { Navigation } from './Navigation'
import { MainLay } from './MainLay'
import { Article } from './Article'
import '../UserLayout.css'
import { MenuLay } from './MenuLay'
export const UserLayout = () => {
  return (
    <div className="admin-container">
      <HeaderLay/>
      <Navigation />
      <div className="content">
        <MenuLay />
        <MainLay />
        <Article />
      </div>
    </div>
  )
}
