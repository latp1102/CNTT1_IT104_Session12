import '../UserLayout.css'
import { Cart } from './Cart'
export const MainLay = () => {
  return (
    <main className="main-content">
      {Array.from({ length: 8 }).map((_, index) => (
        <Cart key={index} />
      ))}
    </main>
  )
}
