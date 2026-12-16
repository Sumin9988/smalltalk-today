import { Link } from 'react-router-dom'
import { StateMessage } from '../components/Blocks'
import { Shell } from '../components/Layout'
import notFoundImg from '../assets/notfound.png'

export default function NotFoundPage() {
  return (
    <Shell hideNav>
      <main className="full-center">
        <StateMessage
          image={notFoundImg}
          title="페이지를 찾을 수 없어요"
          message={
            <>
              주소가 잘못되었거나
              <br />
              페이지가 이동했을 수 있어요.
            </>
          }
          action={
            <Link to="/" className="btn-outline">
              홈 화면으로 이동
            </Link>
          }
        />
      </main>
    </Shell>
  )
}
