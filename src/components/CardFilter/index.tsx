import { useDispatch, useSelector } from 'react-redux'
import { switchFilter } from '../../store/reducers/filter'
import * as S from './styles'
import * as enums from '../../utils/enums/Task'
import type { RootReducer } from '../../store'
export type Props = {
  caption: string
  criterion: 'priority' | 'status' | 'all'
  value?: enums.Priority | enums.Status
}
const CardFilter = ({ caption, criterion, value }: Props) => {
  const { filter, tasks } = useSelector((state: RootReducer) => state)
  const dispatch = useDispatch()
  const verifyIsActive = () => {
    const sameCriterion = filter.criterion === criterion
    const sameValue = filter.value === value
    return sameCriterion && sameValue
  }
  const countTasks = () => {
    if (criterion === 'all') return tasks.itens.length
    if (criterion === 'priority') {
      return tasks.itens.filter((item) => item.priority === value).length
    }
    if (criterion === 'status') {
      return tasks.itens.filter((item) => item.status === value).length
    }
  }
  const filtring = () => {
    dispatch(
      switchFilter({
        criterion,
        value
      })
    )
  }
  const counter = countTasks()
  const active = verifyIsActive()
  return (
    <S.Card active={active} onClick={filtring}>
      <S.Counter>{counter}</S.Counter>
      <S.Label>{caption}</S.Label>
    </S.Card>
  )
}
export default CardFilter
