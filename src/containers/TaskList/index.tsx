import { useSelector } from 'react-redux'
import { MainContainer, Title } from '../../styles'
import type { RootReducer } from '../../store'
import Task from '../../components/Task'
const TaskList = () => {
  const { itens } = useSelector((state: RootReducer) => state.tasks)
  const { term, criterion, value } = useSelector(
    (state: RootReducer) => state.filter
  )
  const filterTasks = () => {
    let filteredTasks = itens
    if (term !== undefined) {
      filteredTasks = filteredTasks.filter(
        (item) => item.title.toLowerCase().search(term.toLowerCase()) >= 0
      )
      if (criterion === 'priority') {
        filteredTasks = filteredTasks.filter((item) => item.priority === value)
      } else if (criterion === 'status') {
        filteredTasks = filteredTasks.filter((item) => item.status === value)
      }
      return filteredTasks
    } else {
      return itens
    }
  }
  const tasks = filterTasks()
  const showFilteredResult = (quantity: number) => {
    let message = ''
    const complementation =
      term !== undefined && term.length > 0 ? `and "${term}"` : ''
    if (criterion === 'all') {
      message = `${quantity} Task(s) found as: "All" ${complementation}`
    } else {
      message = `${quantity} Task(s) found as: "${`${value}`}" ${complementation}`
    }
    return message
  }
  const message = showFilteredResult(tasks.length)
  return (
    <MainContainer>
      <Title as="p">{message}</Title>
      <ul>
        {tasks.map((t) => (
          <li key={t.title}>
            <Task
              id={t.id}
              description={t.description}
              priority={t.priority}
              status={t.status}
              title={t.title}
            ></Task>
          </li>
        ))}
      </ul>
    </MainContainer>
  )
}
export default TaskList
