import { useState, type FormEvent } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { MainContainer, Title, Field, SaveButton } from '../../styles'
import { FormField, Options, Option } from './styles'
import * as enums from '../../utils/enums/Task'
import { cadastre } from '../../store/reducers/tasks'

const Form = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState(enums.Priority.NORMAL)

  const cadastreTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    dispatch(
      cadastre({
        title,
        priority,
        description,
        status: enums.Status.PENDING
      })
    )
    navigate('/')
  }

  return (
    <MainContainer>
      <Title>New task</Title>
      <FormField onSubmit={cadastreTask}>
        <Field
          value={title}
          onChange={({ target }) => setTitle(target.value)}
          type="text"
          placeholder="Title"
        ></Field>
        <Field
          value={description}
          onChange={({ target }) => setDescription(target.value)}
          as="textarea"
          placeholder="Task description"
        ></Field>
        <Options>
          <p>Priority</p>
          {Object.values(enums.Priority).map((priority) => (
            <Option key={priority}>
              <input
                value={priority}
                type="radio"
                onChange={(event) =>
                  setPriority(event.target.value as enums.Priority)
                }
                name="priority"
                id={priority}
                defaultChecked={priority === enums.Priority.NORMAL}
              />
              {''}
              <label htmlFor={priority}>{priority}</label>
            </Option>
          ))}
        </Options>
        <SaveButton type="submit">Cadastre</SaveButton>
      </FormField>
    </MainContainer>
  )
}

export default Form
