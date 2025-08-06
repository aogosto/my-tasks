import { useEffect, useState, type ChangeEvent } from 'react'
import { useDispatch } from 'react-redux'
import * as S from './styles'
import { remove, edit, switchStatus } from '../../store/reducers/tasks'
import type TaskClass from '../../models/Task'
import { SaveButton, StyledButton } from '../../styles'
import * as enums from '../../utils/enums/Task'

type Props = TaskClass

const Task = ({
  description: descriptionOriginal,
  priority,
  status,
  title,
  id
}: Props) => {
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)
  const [description, setDescription] = useState('')

  useEffect(() => {
    if (descriptionOriginal.length > 0) {
      setDescription(descriptionOriginal)
    }
  }, [descriptionOriginal])

  function cancelEdit() {
    setIsEditing(false)
    setDescription(descriptionOriginal)
  }

  function switchStatusTask(event: ChangeEvent<HTMLInputElement>) {
    dispatch(
      switchStatus({
        id,
        finished: event.target.checked
      })
    )
  }

  return (
    <S.Card>
      <label htmlFor={title}>
        <input
          type="checkbox"
          id={title}
          checked={status === enums.Status.FINISHED}
          onChange={switchStatusTask}
        />
        <S.Title>
          {isEditing && <em>Editing: </em>}
          {title}
        </S.Title>
      </label>
      <S.Tag parameter="priority" priority={priority}>
        {priority}
      </S.Tag>
      <S.Tag parameter="status" status={status}>
        {status}
      </S.Tag>
      <S.Description
        disabled={!isEditing}
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      ></S.Description>
      <S.ActionBar>
        {isEditing ? (
          <>
            <SaveButton
              onClick={() => {
                dispatch(
                  edit({
                    description,
                    priority,
                    status,
                    title,
                    id
                  })
                )
                setIsEditing(false)
              }}
            >
              Save
            </SaveButton>
            <S.CancelRemoveButton onClick={cancelEdit}>
              Cancel
            </S.CancelRemoveButton>
          </>
        ) : (
          <>
            <StyledButton onClick={() => setIsEditing(true)}>Edit</StyledButton>
            <S.CancelRemoveButton onClick={() => dispatch(remove(id))}>
              Remove
            </S.CancelRemoveButton>
          </>
        )}
      </S.ActionBar>
    </S.Card>
  )
}

export default Task
