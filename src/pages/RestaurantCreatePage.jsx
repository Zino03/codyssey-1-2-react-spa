import { useNavigate } from 'react-router'
import RestaurantForm from '../components/RestaurantForm.jsx'
import { useToast } from '../hooks/useToast.js'
import { createRestaurant } from '../lib/restaurantsApi.js'

function RestaurantCreatePage() {
  const navigate = useNavigate()
  const showToast = useToast()

  // 폼은 "검증된 값"만 넘겨주고, 어디에 어떻게 저장할지는 페이지가 정한다
  async function handleCreate(payload) {
    const created = await createRestaurant(payload)
    showToast(`'${created.name}'을(를) 등록했습니다.`)
    navigate(`/restaurants/${created.id}`)
  }

  return (
    <section>
      <h1>맛집 등록</h1>
      <RestaurantForm
        submitLabel="등록"
        onSubmit={handleCreate}
        cancelTo="/restaurants"
      />
    </section>
  )
}

export default RestaurantCreatePage
