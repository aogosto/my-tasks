import { useDispatch, useSelector } from 'react-redux'
import CardFilter from '../../components/CardFilter'
import * as S from './styles'
import { Field, StyledButton } from '../../styles'
import type { RootReducer } from '../../store'
import { switchTerm } from '../../store/reducers/filter'
import * as enums from '../../utils/enums/Task'
import { useNavigate } from 'react-router-dom'

type Props = {
  showFilters: boolean
}

const SideBar = ({ showFilters }: Props) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { term } = useSelector((state: RootReducer) => state.filter)

  return (
    <S.Aside>
      <div>
        {showFilters ? (
          <>
            <Field
              type="text"
              placeholder="Search"
              value={term}
              onChange={(event) => dispatch(switchTerm(event.target.value))}
            />
            <S.Filters>
              <CardFilter
                value={enums.Status.PENDING}
                criterion="status"
                caption="Pending"
              ></CardFilter>
              <CardFilter
                value={enums.Status.FINISHED}
                criterion="status"
                caption="Finished"
              ></CardFilter>
              <CardFilter
                value={enums.Priority.URGENT}
                criterion="priority"
                caption="Urgent"
              ></CardFilter>
              <CardFilter
                value={enums.Priority.IMPORTANT}
                criterion="priority"
                caption="Important"
              ></CardFilter>
              <CardFilter
                value={enums.Priority.NORMAL}
                criterion="priority"
                caption="Normal"
              ></CardFilter>
              <CardFilter criterion="all" caption="All"></CardFilter>
            </S.Filters>
          </>
        ) : (
          <StyledButton onClick={() => navigate('/')}>
            Go back to task list
          </StyledButton>
        )}
      </div>
    </S.Aside>
  )
}
export default SideBar
