import AddButton from '../../components/AddButton'
import SideBar from '../../containers/SideBar'
import TaskList from '../../containers/TaskList'

const Home = () => (
  <>
    <SideBar showFilters></SideBar>
    <TaskList></TaskList>
    <AddButton></AddButton>
  </>
)

export default Home
